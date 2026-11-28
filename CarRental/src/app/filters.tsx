import React, { useState } from 'react';
import {StyleSheet,
        Text,
        View,
        TouchableOpacity,
        ScrollView,
      } from 'react-native';
import { useRouter } from 'expo-router';
import { FilterChip } from '../components/FilterChip';
import { PriceSlider } from '../components/PriceSlider';
import { noFilters, useFilters } from '../context/FiltersContext';

export default function FiltersScreen() {
  const router = useRouter();

const { filters, setFilters } = useFilters();

  const [selectedFuel, setSelectedFuel] = useState(filters.fuel);
  const [selectedDoors, setSelectedDoors] = useState(filters.doors);
  const [selectedTrunk, setSelectedTrunk] = useState(filters.trunk);
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);
  const [selectedBrand, setSelectedBrand] = useState(filters.brand);
  const [selectedCarType, setSelectedCarType] = useState(filters.carType);

  const applyFilters = () => {
    setFilters({
      fuel: selectedFuel,
      doors: selectedDoors,
      trunk: selectedTrunk,
      maxPrice,
      brand: selectedBrand,
      carType: selectedCarType,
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
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Filters</Text>
          <PriceSlider
              value={maxPrice}
              min={300}
              max={1500}
              step={50}
              onValueChange={setMaxPrice}/>
      <Text style={styles.sectionTitle}>Powertrain</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="All"
          selected={selectedFuel === null}
          onPress={() => setSelectedFuel(null)}
        />

        <FilterChip
          label="Electric"
          selected={selectedFuel === 'electric'}
          onPress={() => setSelectedFuel('electric')}
        />

        <FilterChip
          label="Hybrid"
          selected={selectedFuel === 'hybrid'}
          onPress={() => setSelectedFuel('hybrid')}
        />

        <FilterChip
          label="Diesel"
          selected={selectedFuel === 'diesel'}
          onPress={() => setSelectedFuel('diesel')}
        />

        <FilterChip
          label="Gasoline"
          selected={selectedFuel === 'gasoline'}
          onPress={() => setSelectedFuel('gasoline')}
        />
      </View>

      <Text style={styles.sectionTitle}>Doors</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="Any"
          selected={selectedDoors === null}
          onPress={() => setSelectedDoors(null)}
        />

        <FilterChip
          label="2 doors"
          selected={selectedDoors === 2}
          onPress={() => setSelectedDoors(2)}
        />

        <FilterChip
          label="4 doors"
          selected={selectedDoors === 4}
          onPress={() => setSelectedDoors(4)}
        />

      </View>

      <Text style={styles.sectionTitle}>Trunk capacity</Text>

      <View style={styles.filterGroup}>
        <FilterChip
          label="Any"
          selected={selectedTrunk === null}
          onPress={() => setSelectedTrunk(null)}
        />

        <FilterChip
          label="300+ L"
          selected={selectedTrunk === 300}
          onPress={() => setSelectedTrunk(300)}
        />

        <FilterChip
          label="500+ L"
          selected={selectedTrunk === 500}
          onPress={() => setSelectedTrunk(500)}
        />
      </View>

      <Text style={styles.sectionTitle}>Brand</Text>

      <View style={styles.filterGroup}>
        {['All', 'Toyota', 'Volkswagen', 'Skoda', 'Kia',
          'Tesla', 'BMW', 'Hyundai', 'Volvo', 'Audi', 'Fiat'
        ].map((brand) => (
          <FilterChip
            key={brand}
            label={brand}
            selected={
              brand === 'All'
                ? selectedBrand === null
                : selectedBrand === brand
            }
            onPress={() =>
              setSelectedBrand(brand === 'All' ? null : brand)
            }
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Car Type</Text>

      <View style={styles.filterGroup}>
        {['All', 'hatchback', 'sedan', 'suv', 'estate',
          'cabrio', 'coupe', 'minivan'
        ].map((type) => (
          <FilterChip
            key={type}
            label={type === 'All' ? 'All' : type.toUpperCase()}
            selected={
              type === 'All'
                ? selectedCarType === null
                : selectedCarType === type
            }
            onPress={() =>
              setSelectedCarType(type === 'All' ? null : type)
            }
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
      backgroundColor: '#F4F5F7',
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
      backgroundColor: '#00B4B6',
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
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});