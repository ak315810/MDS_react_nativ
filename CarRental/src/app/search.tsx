import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useFilters } from '../context/FiltersContext';
import { getCachedCars } from '../services/storageService';
import { Car } from '../services/mockCars';
import { CarCard } from '../components/CarCard';
import { filterCars } from '../services/carFilters';
import { availableCars } from '../services/availability';
import { useBooking } from '../context/BookingContext';
import { colors } from '../constants/theme';

export default function SearchScreen() {
  const [cars, setCars] = useState<Car[]>([]);
  const router = useRouter();
  const { filters } = useFilters();
  const { location, startDate, endDate } = useBooking();

  useEffect(() => {
    const loadCars = async () => {
      const storedCars = await getCachedCars();
      setCars(await availableCars(storedCars, location, startDate, endDate));
    };

    loadCars();
  }, [location, startDate, endDate]);

  const displayedCars = filterCars(cars, filters);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Results</Text>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => router.push('/filters')}
        >
          <Text style={styles.filterButtonText}>Filters</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.resultsCount}>
        {displayedCars.length} cars available{location ? ` in ${location}` : ''}
      </Text>

      <FlatList
        data={displayedCars}
        keyExtractor={(item) => item.vehicleId}
        renderItem={({ item }) => (
          <CarCard
            brand={item.brand}
            model={item.model}
            dailyPrice={item.dailyPrice}
            specs={`${item.fuelType} - ${item.color}`}
            imageUrl={item.images?.[0]}
            onPress={() => router.push(`/car/${item.vehicleId}`)}
          />
        )}
        initialNumToRender={5}
        windowSize={5}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No cars match the selected filters.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  filterButton: {
    backgroundColor: colors.turquoise,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },

  filterButtonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },

  resultsCount: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 32,
  },
});