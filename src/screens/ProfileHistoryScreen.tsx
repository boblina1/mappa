import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import VisitHistoryItem from '../components/VisitHistoryItem';
import { userProfile, visitHistory } from '../constants/mockData';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/colors';

export default function ProfileHistoryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>PROFILE & HISTORY</Text>

        <View style={styles.profileSection}>
          <Image
            source={{ uri: userProfile.avatar }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{userProfile.name}</Text>
          <Text style={styles.vibePoints}>{userProfile.vibePoints} VIBE POINTS</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>{userProfile.stats[0].label}</Text>
            <Text style={styles.statPoints}>({userProfile.stats[0].points})</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>{userProfile.stats[1].label}</Text>
            <Text style={styles.statPoints}>({userProfile.stats[1].points})</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.mapWrappedBanner} activeOpacity={0.8}>
          <Text style={styles.mapWrappedTitle}>MAP WRAPPED</Text>
          <Text style={styles.mapWrappedSubtitle}>Get your Map Wrapped 2024!</Text>
        </TouchableOpacity>

        <Text style={styles.sectionHeader}>VISIT HISTORY</Text>
        <View style={styles.visitHistoryList}>
          {visitHistory.map((item) => (
            <VisitHistoryItem
              key={item.id}
              icon={item.icon}
              title={item.title}
              date={item.date}
              checked={item.checked}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.premiumButton} activeOpacity={0.8}>
          <Text style={styles.premiumButtonText}>PREMIUM STATUS</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  header: {
    fontSize: FontSize.title,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: Spacing.md,
  },
  name: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  vibePoints: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.accentTeal,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
    gap: Spacing.lg,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  statLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginRight: Spacing.xs,
  },
  statPoints: {
    fontSize: FontSize.sm,
    color: Colors.accentTeal,
    fontWeight: '600',
  },
  mapWrappedBanner: {
    backgroundColor: Colors.accentTeal,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  mapWrappedTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.background,
    marginBottom: Spacing.xs,
  },
  mapWrappedSubtitle: {
    fontSize: FontSize.md,
    color: Colors.background,
    opacity: 0.95,
  },
  sectionHeader: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  visitHistoryList: {
    marginBottom: Spacing.xl,
  },
  premiumButton: {
    backgroundColor: Colors.accentTeal,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumButtonText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.background,
  },
});
