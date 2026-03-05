import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';
import LocationCard from '../components/LocationCard';
import {
  categories,
  recommendedLocation,
} from '../constants/mockData';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/colors';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ExploreScreen() {
  const navigation = useNavigation<Nav>();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategories, setActiveCategories] = useState(categories);

  const handleCategoryPress = (id: string) => {
    setActiveCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, active: true } : { ...cat, active: false }
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View style={styles.logoRow}>
            <Ionicons
              name="location"
              size={24}
              color={Colors.accentTeal}
              style={styles.logoIcon}
            />
            <Text style={styles.logoText}>MAPP</Text>
          </View>
          <Text style={styles.headerTitle}>EXPLORE</Text>
          <TouchableOpacity style={styles.sendButton} activeOpacity={0.7}>
            <Ionicons
              name="paper-plane"
              size={24}
              color={Colors.accentTeal}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <SearchBar
            placeholder="SEARCH INTERESTS"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
          style={styles.categoriesContainer}
        >
          {activeCategories.map((cat) => (
            <CategoryChip
              key={cat.id}
              name={cat.name}
              icon={cat.icon}
              active={cat.active}
              onPress={() => handleCategoryPress(cat.id)}
            />
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.cardContainer}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('LocationDetail', { locationId: recommendedLocation.id })}
        >
          <LocationCard
            category={recommendedLocation.category}
            name={recommendedLocation.name}
            rating={recommendedLocation.rating}
            reviewCount={recommendedLocation.reviewCount}
            distance={recommendedLocation.distance}
            description={recommendedLocation.description}
            images={recommendedLocation.images}
          />
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.passButton} activeOpacity={0.7}>
            <Ionicons
              name="close"
              size={28}
              color={Colors.accentTeal}
            />
            <Text style={styles.passButtonText}>PASS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.likeButton} activeOpacity={0.7}>
            <Ionicons
              name="checkmark"
              size={28}
              color={Colors.background}
            />
            <Text style={styles.likeButtonText}>LIKE</Text>
          </TouchableOpacity>
        </View>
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
    paddingBottom: Spacing.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.lg,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    marginRight: Spacing.xs,
  },
  logoText: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.accentTeal,
  },
  headerTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  sendButton: {
    padding: Spacing.sm,
  },
  searchContainer: {
    marginBottom: Spacing.lg,
  },
  categoriesContainer: {
    marginBottom: Spacing.md,
  },
  categoriesScroll: {
    paddingVertical: Spacing.sm,
  },
  cardContainer: {
    marginBottom: Spacing.xl,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    justifyContent: 'center',
  },
  passButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.accentTeal,
    gap: Spacing.sm,
  },
  passButtonText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.accentTeal,
  },
  likeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.accentTeal,
    gap: Spacing.sm,
  },
  likeButtonText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.background,
  },
});
