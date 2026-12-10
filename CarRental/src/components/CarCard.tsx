import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';

interface Props {
  brand: string;
  model: string;
  dailyPrice: number;
  specs?: string;
  image?: string;
  imageUrl?: string;
  onPress?: () => void;
}

export function CarCard({ brand, model, dailyPrice, specs, image, imageUrl, onPress }: Props) {
  const photoUri = image || imageUrl;

  return (
    <View style={styles.card}>
      <Image source={{ uri: photoUri }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{brand} {model}</Text>
        {specs ? <Text style={styles.specs}>{specs}</Text> : null}
        <Text style={styles.price}>{dailyPrice} DKK/day</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Rent ${brand} ${model}`}
      >
        <Text style={styles.buttonText}>Rent</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 76,
    height: 56,
    borderRadius: 6,
    backgroundColor: colors.gray,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primary,
  },
  specs: {
    fontSize: 12,
    color: colors.textSecondary,
    marginVertical: 2,
  },
  price: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.primary,
  },
  button: {
    backgroundColor: colors.turquoise,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginLeft: 8,
  },
  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
    fontSize: 13,
  },
});