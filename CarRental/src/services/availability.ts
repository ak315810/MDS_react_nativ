import { Car } from './mockCars';
import { getQueue } from './syncQueue';
import { SyncQueueItem } from './syncTypes';

// Local calendar day as YYYY-MM-DD, the format bookings are stored in
export function toIsoDate(date: Date): string {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
}

function overlaps(queue: SyncQueueItem[], vehicleId: string, startDate: string, endDate: string): boolean {
    return queue.some(
        ({ syncStatus, bookingData }) =>
        syncStatus !== 'failed' &&
        syncStatus !== 'cancelled' &&
        bookingData.vehicleId === vehicleId &&
        startDate <= bookingData.endDate &&
        endDate >= bookingData.startDate
    );
}

export async function isCarBooked(vehicleId: string, startDate: string, endDate: string): Promise<boolean> {
    return overlaps(await getQueue(), vehicleId, startDate, endDate);
}

// Cars in the chosen city that are free for the chosen dates (no city or dates = no filter)
export async function availableCars(cars: Car[], city: string, startDate: Date | null, endDate: Date | null): Promise<Car[]> {
    const inCity = city ? cars.filter((car) => car.city === city) : cars;
    if (!startDate || !endDate) return inCity;
    const queue = await getQueue();
    const start = toIsoDate(startDate);
    const end = toIsoDate(endDate);
    return inCity.filter((car) => !overlaps(queue, car.vehicleId, start, end));
}
