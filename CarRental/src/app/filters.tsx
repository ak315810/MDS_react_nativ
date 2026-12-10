import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FilterChip } from '../components/FilterChip';
import { PriceSlider } from '../components/PriceSlider';
import {
  noFilters,
  useFilters,
  MAX_DAILY_PRICE,
} from '../context/FiltersContext';
import { mockCars } from '../services/mockCars';
import { colors } from '../constants/theme';

const brands = [...new Set(mockCars.map(car => car.brand))].sort();
const carTypes = [...new Set(mockCars.map(car => car.carType))].sort();
const carColors = [...new Set(mockCars.map(car => car.color))].sort();
const doorOptions = [...new Set(mockCars.map(car => car.doors))]
  .sort((a, b) => a - b);

export default function FiltersScreen() {
  const router = useRouter();
  const { filters, setFilters } = useFilters();

  const [selectedFuel, setSelectedFuel] = useState(filters.fuel);
  const [selectedDoors, setSelectedDoors] = useState(filters.doors);
  const [selectedTrunk, setSelectedTrunk] = useState(filters.trunk);
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);
  const [selectedBrand, setSelectedBrand] = useState(filters.brand);
  const [selectedCarType, setSelectedCarType] = useState(filters.carType);
  const [selectedColor, setSelectedColor] = useState(filters.color);

  const applyFilters = () => {
    setFilters({
      fuel: selectedFuel,
      doors: selectedDoors,
      trunk: selectedTrunk,
      maxPrice,
      brand: selectedBrand,
      carType: selectedCarType,
      color: selectedColor,
    });

    router.dismissTo('/search');
  };

  const clearFilters = () => {
    setSelectedFuel(noFilters.fuel);
    setSelectedDoors(noFilters.doors);
    setSelectedTrunk(noFilters.trunk);
    setMaxPrice(noFilters.maxPrice);
    setSelectedBrand(noFilters.brand);
    setSelectedCarType(noFilters.carType);
    setSelectedColor(noFilters.color);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>Filters</Text>

      <PriceSlider
        value={maxPrice}
        min={300}
        max={MAX_DAILY_PRICE}
        step={50}
        onValueChange={setMaxPrice}
      />

      <Text style={styles.sectionTitle}>Powertrain</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="All"
          selected={selectedFuel === null}
          onPress={() => setSelectedFuel(null)}
        />

        {['electric', 'hybrid', 'diesel', 'gasoline'].map(fuel => (
          <FilterChip
            key={fuel}
            label={fuel.charAt(0).toUpperCase() + fuel.slice(1)}
            selected={selectedFuel === fuel}
            onPress={() => setSelectedFuel(fuel)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Doors</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="Any"
          selected={selectedDoors === null}
          onPress={() => setSelectedDoors(null)}
        />

        {doorOptions.map(doors => (
          <FilterChip
            key={doors}
            label={`${doors} doors`}
            selected={selectedDoors === doors}
            onPress={() => setSelectedDoors(doors)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Trunk capacity</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="Any"
          selected={selectedTrunk === null}
          onPress={() => setSelectedTrunk(null)}
        />

        {[300, 500].map(capacity => (
          <FilterChip
            key={capacity}
            label={`${capacity}+ L`}
            selected={selectedTrunk === capacity}
            onPress={() => setSelectedTrunk(capacity)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Brand</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="All"
          selected={selectedBrand === null}
          onPress={() => setSelectedBrand(null)}
        />

        {brands.map(brand => (
          <FilterChip
            key={brand}
            label={brand}
            selected={selectedBrand === brand}
            onPress={() => setSelectedBrand(brand)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Car Type</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="All"
          selected={selectedCarType === null}
          onPress={() => setSelectedCarType(null)}
        />

        {carTypes.map(type => (
          <FilterChip
            key={type}
            label={type.toUpperCase()}
            selected={selectedCarType === type}
            onPress={() => setSelectedCarType(type)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Color</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="All"
          selected={selectedColor === null}
          onPress={() => setSelectedColor(null)}
        />

        {carColors.map(color => (
          <FilterChip
            key={color}
            label={color.charAt(0).toUpperCase() + color.slice(1)}
            selected={selectedColor === color}
            onPress={() => setSelectedColor(color)}
          />
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={applyFilters}
      >
        <Text style={styles.buttonText}>Apply filters</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.clear} onPress={clearFilters}>
        <Text>Clear filters</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.gray,
  },

  container: {
    padding: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 10,
  },

  filterGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  button: {
    backgroundColor: colors.turquoise,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
  },

  clear: {
    padding: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});