import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../constants/colors';

interface CategoryChipProps {
  name: string;
  icon: string;
  active: boolean;
  onPress?: () => void;
}

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  paw: 'paw',
  brush: 'brush',
  compass: 'compass',
  'musical-notes': 'musical-notes',
  grid: 'grid',
};

export default function CategoryChip({ name, icon, active, onPress }: CategoryChipProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper} activeOpacity={0.7}>
      <View style={[styles.iconCircle, active && styles.iconCircleActive]}>
        <Ionicons
          name={(iconMap[icon] || 'ellipse') as any}
          size={22}
          color={active ? Colors.background : Colors.accentTeal}
        />
      </View>
      <Text style={[styles.label, active && styles.labelActive]}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    width: 60,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.accentTealLight,
    borderWidth: 1.5,
    borderColor: Colors.accentTeal,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  iconCircleActive: {
    backgroundColor: Colors.accentTeal,
    borderColor: Colors.accentTealDark,
  },
  label: {
    fontSize: FontSize.xs,
    color: Colors.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
  },
  labelActive: {
    fontWeight: '700',
    color: Colors.accentTeal,
  },
});
