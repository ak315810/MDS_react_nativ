import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { useRouter } from 'expo-router';

import { Car } from '../services/mockCars';
import { getCachedCars } from '../services/storageService';
import { useFilters, noFilters } from '../context/FiltersContext';
import { filterCars } from '../services/carFilters';
import { availableCars } from '../services/availability';
import { useBooking } from '../context/BookingContext';
import { cities } from '../services/locations';
import { colors } from '../constants/theme';

export default function ExploreScreen() {
  const [cars, setCars] = useState<Car[]>([]);
  const router = useRouter();
  const { filters, setFilters } = useFilters();
  const { location, startDate, endDate } = useBooking();
  const city = cities.find((c) => c.name === location);
  // the chosen city, or all of Denmark when none is chosen yet
  const region = city
    ? { latitude: city.latitude, longitude: city.longitude, latitudeDelta: 0.12, longitudeDelta: 0.12 }
    : { latitude: 56.1, longitude: 10.4, latitudeDelta: 3.5, longitudeDelta: 4.5 };

  useEffect(() => {
    const loadCars = async () => {
      const storedCars = await getCachedCars();
      setCars(await availableCars(storedCars, location, startDate, endDate));
    };

    loadCars();
  }, [location, startDate, endDate]);

  const displayedCars = filterCars(cars, filters).filter(
    car =>
      Number.isFinite(car.coordinates?.latitude) &&
      Number.isFinite(car.coordinates?.longitude)
  );

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
      >
        {displayedCars.map(car => (
          <Marker
            key={car.vehicleId}
            coordinate={car.coordinates}
            pinColor={colors.turquoise}
          >
            <Callout
              onPress={() => router.push(`/car/${car.vehicleId}`)}
            >
              <View style={styles.callout}>
                <Text style={styles.carName}>
                  {car.brand} {car.model}
                </Text>

                <Text style={styles.price}>
                  {car.dailyPrice} DKK/day
                </Text>

                <Text>
                  {car.fuelType} · {car.doors} doors
                </Text>

                <Text style={styles.details}>
                  Tap to view details
                </Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <View style={styles.overlay}>
        <Text style={styles.resultsCount}>
          {displayedCars.length} cars found
        </Text>

        <TouchableOpacity
          onPress={() => setFilters(noFilters)}
          style={styles.clearButton}
        >
          <Text style={styles.clearButtonText}>
            Clear filters
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    width: '100%',
    height: '100%',
  },

  callout: {
    minWidth: 160,
    padding: 8,
  },

  carName: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.turquoise,
    marginVertical: 5,
  },

  details: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 12,
  },

  overlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
  },

  resultsCount: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  clearButton: {
    backgroundColor: colors.turquoise,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },

  clearButtonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});