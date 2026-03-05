import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize } from '../constants/colors';

interface VisitHistoryItemProps {
  icon: string;
  title: string;
  date: string;
  checked: boolean;
}

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  location: 'location-outline',
  paw: 'paw-outline',
  time: 'time-outline',
};

export default function VisitHistoryItem({ icon, title, date, checked }: VisitHistoryItemProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name={(iconMap[icon] || 'ellipse-outline') as any}
        size={20}
        color={Colors.accentTeal}
        style={styles.icon}
      />
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Ionicons name="checkmark" size={14} color={Colors.background} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  icon: {
    marginRight: Spacing.md,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  date: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.accentTeal,
    borderColor: Colors.accentTeal,
  },
});
