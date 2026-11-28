import { createContext, ReactNode, useContext, useState } from 'react';

export interface Filters {
    fuel: string | null;
    doors: number | null;
    trunk: number | null;
    maxPrice: number;
    brand: string | null;
    carType: string | null;
    }

export const noFilters: Filters = {
    fuel: null, doors: null, trunk: null, maxPrice: 1500, brand: null, carType: null,
    };

const FiltersContext = createContext<{ filters: Filters; setFilters: (f: Filters) => void } | undefined>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
    const [filters, setFilters] = useState<Filters>(noFilters);
    return <FiltersContext.Provider value={{ filters, setFilters }}>{children}</FiltersContext.Provider>;
    }

export function useFilters() {
    const context = useContext(FiltersContext);
    if (!context) throw new Error('useFilters must be used inside a FiltersProvider');
    return context;
    }