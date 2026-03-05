import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../constants/colors';

const { width } = Dimensions.get('window');

interface LocationCardProps {
  category: string;
  name: string;
  rating: number;
  reviewCount: number;
  distance: string;
  description: string;
  images: string[];
}

export default function LocationCard({
  category,
  name,
  rating,
  reviewCount,
  distance,
  description,
  images,
}: LocationCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>RECOMMENDED:</Text>
        <Text style={styles.categoryTitle}>
          {category} ({name})
        </Text>
      </View>

      <View style={styles.imageRow}>
        {images.map((uri, i) => (
          <Image key={i} source={{ uri }} style={styles.image} />
        ))}
      </View>

      <View style={styles.ratingRow}>
        <Ionicons name="star" size={14} color={Colors.starYellow} />
        <Text style={styles.ratingText}>
          {rating} stars ({reviewCount} reviews)
        </Text>
      </View>

      <View style={styles.distanceRow}>
        <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
        <Text style={styles.distanceText}>{distance}</Text>
      </View>

      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    marginTop: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: '600',
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  },
  categoryTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  imageRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  image: {
    flex: 1,
    height: 90,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#E0E0E0',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingText: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
    marginLeft: 4,
    fontWeight: '500',
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  distanceText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  description: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});
