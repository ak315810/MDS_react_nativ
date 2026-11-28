import NetInfo from '@react-native-community/netinfo';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { setNetworkStatus } from '../services/syncQueue';
import { BookingProvider } from '@/context/BookingContext';
import { BottomBar } from '@/components/BottomBar';
import { FiltersProvider } from '@/context/FiltersContext';

export default function RootLayout() {
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetworkStatus(state.isConnected !== false);
    });
    return unsubscribe;
  }, []);

  return (
    <BookingProvider>
      <FiltersProvider>
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Home' }} />
            <Stack.Screen name="pick-location" options={{ title: 'Pick-up location' }} />
            <Stack.Screen name="search" options={{ title: 'Search Results' }} />
            <Stack.Screen name="explore" options={{ title: 'Explore' }} />
            <Stack.Screen name="car/[id]" options={{ title: 'Car Details' }} />
            <Stack.Screen name="checkout" options={{ title: 'Booking Details' }} />
            <Stack.Screen name="payment" options={{ title: 'Payment Details'}} />
            <Stack.Screen name="confirmation" options={{ title: 'Booking Confirmation', headerBackVisible: false, gestureEnabled: false }} />
            <Stack.Screen name="bookings" options={{ title: 'My Bookings'}} />
            <Stack.Screen name="booking-queued" options={{ title: 'Booking Queued'}} />
            <Stack.Screen name="booking-failed" options={{ title: 'Booking Failed'}} />
            <Stack.Screen name="account" options={{ title: 'User Account'}} />
            <Stack.Screen name="filters" options={{ title: 'Filters'}} />
            <Stack.Screen name="policies" options={{ title: 'Terms and Policies'}} />
            <Stack.Screen name="booking/[id]" options={{ title: 'Booking' }} />
            <Stack.Screen name="cancelled-bookings" options={{ title: 'Cancelled Bookings' }} />
          </Stack>
        <BottomBar />
      </FiltersProvider>
    </BookingProvider>
  );
}
