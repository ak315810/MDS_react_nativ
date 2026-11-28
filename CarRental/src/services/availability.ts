import { getQueue } from './syncQueue';

export async function isCarBooked(vehicleId: string, startDate: string, endDate: string): Promise<boolean> {
    const queue = await getQueue();
    return queue.some(
        ({ syncStatus, bookingData }) =>
        syncStatus !== 'failed' &&
        syncStatus !== 'cancelled' &&
        bookingData.vehicleId === vehicleId &&
        startDate <= bookingData.endDate &&
        endDate >= bookingData.startDate
    );
    }