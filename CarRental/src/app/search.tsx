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

export default function SearchScreen() {
  const [cars, setCars] = useState<Car[]>([]);
  const router = useRouter();
  const { filters } = useFilters();

  useEffect(() => {
    const loadCars = async () => {
      const storedCars = await getCachedCars();
      setCars(storedCars);
    };

    loadCars();
  }, []);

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
        {displayedCars.length} cars found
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
    backgroundColor: '#FFFFFF',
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
    backgroundColor: '#00B4B6',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },

  filterButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  resultsCount: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 32,
  },
});