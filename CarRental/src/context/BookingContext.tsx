import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

const SEARCH_STORAGE_KEY = '@booking_search_v1';

interface BookingContextType {  location: string;
                                startDate: Date | null;
                                endDate: Date | null;
                                setBookingDetails: (location:string, startDate:Date | null, endDate:Date | null) => void;
                                calculateDays: () => number;
                            }

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({children}: {children:ReactNode}) {
    const [location, setLocation] = useState<string>('');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    // Restore the last search so a reload does not lose it
    useEffect(() => {
        AsyncStorage.getItem(SEARCH_STORAGE_KEY)
            .then((json) => {
                if (!json) return;
                const saved = JSON.parse(json);
                const start = saved.startDate ? new Date(saved.startDate) : null;
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                setLocation(saved.location ?? '');
                // a pick-up day in the past cannot be booked any more: keep the city, drop the dates
                if (start && start >= today) {
                    setStartDate(start);
                    setEndDate(saved.endDate ? new Date(saved.endDate) : null);
                }
            })
            .catch((e) => console.error('Error loading saved search:', e));
        }, []);

    const setBookingDetails = (loc: string, start:Date | null, end:Date | null) => {
        setLocation(loc);
        setStartDate(start);
        setEndDate(end);
        AsyncStorage.setItem(
            SEARCH_STORAGE_KEY,
            JSON.stringify({ location: loc, startDate: start?.toISOString() ?? null, endDate: end?.toISOString() ?? null })
        ).catch((e) => console.error('Error saving search:', e));
        };
    
    const calculateDays = () => {
        if (!startDate || !endDate) return 0;
        const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
        // round, not ceil: a daylight-saving change adds an hour and would charge an extra day
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 1;
        };
    
    return (
        <BookingContext.Provider
            value = {{location, startDate, endDate, setBookingDetails, calculateDays}}>
            {children}
        </BookingContext.Provider>
        );
    }

export function useBooking() {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used inside a BookingProvider');
        }
    return context;
    }