import { createContext, ReactNode, useContext, useState } from 'react';
import { mockCars } from '../services/mockCars';

export const MAX_DAILY_PRICE =
    Math.ceil(Math.max(...mockCars.map(car => car.dailyPrice)) / 50) * 50;

export interface Filters {
    fuel: string | null;
    doors: number | null;
    trunk: number | null;
    maxPrice: number;
    brand: string | null;
    carType: string | null;
    color: string | null;
}

export const noFilters: Filters = {
    fuel: null,
    doors: null,
    trunk: null,
    maxPrice: MAX_DAILY_PRICE,
    brand: null,
    carType: null,
    color: null,
};

const FiltersContext = createContext<{
    filters: Filters;
    setFilters: (f: Filters) => void;
} | undefined>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
    const [filters, setFilters] = useState<Filters>(noFilters);

    return (
        <FiltersContext.Provider value={{ filters, setFilters }}>
            {children}
        </FiltersContext.Provider>
    );
}

export function useFilters() {
    const context = useContext(FiltersContext);

    if (!context) {
        throw new Error('useFilters must be used inside a FiltersProvider');
    }

    return context;
}