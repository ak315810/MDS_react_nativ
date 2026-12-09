import { Car } from './mockCars';
import { Filters } from '../context/FiltersContext';

export function filterCars(cars: Car[], filters: Filters): Car[] {
    return cars.filter(car => {
        const matchesFuel =
            !filters.fuel || car.fuelType === filters.fuel;

        const matchesDoors =
            !filters.doors || car.doors === filters.doors;

        const matchesTrunk =
            !filters.trunk || car.trunkCapacity >= filters.trunk;

        const matchesPrice =
            car.dailyPrice <= filters.maxPrice;

        const matchesBrand =
            !filters.brand || car.brand === filters.brand;

        const matchesCarType =
            !filters.carType || car.carType === filters.carType;

        const matchesColor =
            !filters.color || car.color === filters.color;

        return (
            matchesFuel &&
            matchesDoors &&
            matchesTrunk &&
            matchesPrice &&
            matchesBrand &&
            matchesCarType &&
            matchesColor
        );
    });
}