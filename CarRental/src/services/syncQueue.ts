import AsyncStorage from "@react-native-async-storage/async-storage";
import { SyncQueueItem, BookingPayload, retryDelayMs } from "./syncTypes";

const storageKey = '@car_rental_sync_queue';

let isOnline: boolean = true;
let isProcessing: boolean = false;
let currentRun: Promise<void> | null = null;

export function setNetworkStatus(online:boolean): void{
    isOnline = online;
    if (isOnline) {
        processQueue().catch((err) => console.error("Auto-sync error:", err));
        }
    }

export function getNetworkStatus(): boolean {
    return isOnline;
    }

export async function getQueue(): Promise<SyncQueueItem[]> {   
    const data = await AsyncStorage.getItem(storageKey);
    if (data === null) {
        return [];
        }
        try {
            const parsed = JSON.parse(data);
            return Array.isArray(parsed) ? parsed : [];
            } catch(error) {
                console.error("Storage read error:", error);
                return [];
                }
    }

export async function saveQueue(queue: SyncQueueItem[]): Promise<void> {
    const jsonQueue = JSON.stringify(queue);
    try {   await AsyncStorage.setItem(storageKey, jsonQueue);
        } catch(e) {
            console.error("Storage write failure:", e);
            throw e;
            }
    } 

// All changes go through here, one at a time and on a fresh copy, so they cannot overwrite each other
let lastWrite: Promise<unknown> = Promise.resolve();

function updateQueue<T>(change: (queue: SyncQueueItem[]) => T): Promise<T> {
    const result = lastWrite.then(async () => {
        const queue = await getQueue();
        const value = change(queue);
        await saveQueue(queue);
        return value;
    });
    lastWrite = result.catch(() => {});
    return result;
}


export async function enqueueBooking(bookingData: BookingPayload): Promise<SyncQueueItem> {
    const item = await updateQueue((queue) => {
        const existing = queue.find((i) => i.bookingData.bookingId === bookingData.bookingId);
        if (existing) return existing;

        const newItem: SyncQueueItem = {
            queueId: "queue_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
            operationType: "create_booking",
            retryCount: 0,
            syncStatus: "queued",
            bookingData,
            createdAt: Date.now(),
            nextRetryAt: Date.now(),
        };
        queue.push(newItem);
        return newItem;
    });

    if (isOnline) {
        processQueue();
    }
    return item;
}

export async function submitBooking(bookingData: BookingPayload): Promise<SyncQueueItem>{
    const item = await enqueueBooking(bookingData);
    if (isOnline) {
        try {
        await processQueue();
        } catch(error) {
            console.error("Inmediate sync error:", error);
            }
        } 
        const fresh = await getQueue();
        return fresh.find((i) => i.queueId === item.queueId) || item;
    }

// Waiting or confirmed bookings can be cancelled until the pick-up day
export function canCancel(item: SyncQueueItem): boolean {
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return (item.syncStatus === "queued" || item.syncStatus === "confirmed") && item.bookingData.startDate >= today;
    }

export function cancelQueueItem(queueId: string): Promise<boolean> {
    return updateQueue((queue) => {
        const item = queue.find((i) => i.queueId === queueId);
        if (!item || !canCancel(item)) return false;
        item.syncStatus = "cancelled";
        item.nextRetryAt = undefined;
        return true;
    });
}

export function processQueue(): Promise<void> {
    if (isProcessing && currentRun) {
        return currentRun;
    }
    if (!isOnline) {
        return Promise.resolve();
    }
    currentRun = runQueue();
    return currentRun;
    }

async function runQueue(): Promise<void> {
    isProcessing = true;

    try {
        // Only one run exists at a time, so anything still "syncing" was interrupted (app closed)
        const pending = await updateQueue((queue) => {
            queue.forEach((i) => {
                if (i.syncStatus === "syncing") i.syncStatus = "queued";
            });
            return queue.map((i) => i.queueId);
        });

        for (const queueId of pending) {
            if (!isOnline) break;

            // Check the current state: it may have been cancelled since the run started
            const item = await updateQueue((queue) => {
                const found = queue.find((i) => i.queueId === queueId);
                const ready = found?.syncStatus === "queued" && (!found.nextRetryAt || Date.now() >= found.nextRetryAt);
                if (!found || !ready) return null;
                found.syncStatus = "syncing";
                return { ...found };
            });
            if (!item) continue;

            try {
                await new Promise((r) => setTimeout(r, 600));
                if (!isOnline) {
                    throw new Error("Network offline");
                }
                if (String(item.bookingData.vehicleId).toLowerCase() === "conflict") {
                    throw new Error("car_unavailable");
                }
                item.syncStatus = "confirmed";
                item.referenceCode = "REF-" + Math.random().toString(36).substring(2, 8).toUpperCase();
                item.errorMessage = undefined;
                item.nextRetryAt = undefined;
            } catch (error: any) {
                if (error.message === "car_unavailable") {
                    item.syncStatus = "failed";
                    item.errorMessage = "Booking failed: car no longer available";
                    item.nextRetryAt = undefined;
                } else {
                    const delay = retryDelayMs[item.retryCount] ?? 300000; // NFR-K2 (progressive backoff)
                    item.nextRetryAt = Date.now() + delay;
                    item.retryCount += 1;
                    item.syncStatus = "queued";
                }
            }

            await updateQueue((queue) => {
                const index = queue.findIndex((i) => i.queueId === queueId);
                if (index !== -1) queue[index] = item;
            });
        }
    } finally {
        isProcessing = false;
    }
}