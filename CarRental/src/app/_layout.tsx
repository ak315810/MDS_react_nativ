import { BottomBar } from '@/components/BottomBar';
import { BookingProvider } from '@/context/BookingContext';
import { FiltersProvider } from '@/context/FiltersContext';
import { authService } from '@/services/authService';
import { setNetworkStatus } from '@/services/syncQueue';
import NetInfo from '@react-native-community/netinfo';
import { Stack, usePathname, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

export default function RootLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const [authReady, setAuthReady] = useState(false);
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetworkStatus(state.isConnected !== false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    let active = true;
    setAuthReady(false);
    const checkAuth = async () => {
      const user = await authService.getCurrentUser();
      if (!active) return;
      if (!user && ['/checkout', '/account'].includes(pathname)) {
        router.replace({
          pathname: '/login',
          params: { redirect: pathname },
        });
      }
      setAuthReady(true);
    };
    checkAuth();
    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (!authReady) return null;

  return (
    <BookingProvider>
      <FiltersProvider>
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Home' }} />
            <Stack.Screen name="login" options={{ title: 'Login'}} />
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
