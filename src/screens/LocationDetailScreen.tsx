import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/colors';

export default function LocationDetailScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.floatingAddButton}
        activeOpacity={0.7}
      >
        <Ionicons name="add" size={28} color={Colors.background} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>

      <View style={styles.cardWrapper}>
        <View style={styles.card}>
          <Text style={styles.title}>Bunny Cafe</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={18} color={Colors.starYellow} />
            <Text style={styles.ratingText}>4.7 stars</Text>
          </View>
          <Text style={styles.distance}>2 miles away</Text>

          <View style={styles.illustrationRow}>
            <View style={styles.placeholderBox}>
              <Ionicons name="heart" size={32} color={Colors.accentTeal} />
            </View>
            <View style={styles.placeholderBox}>
              <Ionicons name="heart" size={32} color={Colors.accentTeal} />
            </View>
          </View>

          <View style={styles.iconButtonsRow}>
            <TouchableOpacity style={[styles.iconButton, styles.iconButtonX]} activeOpacity={0.7}>
              <Ionicons name="close" size={22} color={Colors.accentRed} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.iconButton, styles.iconButtonCheck]} activeOpacity={0.7}>
              <Ionicons name="checkmark" size={22} color={Colors.accentTeal} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.passButton} activeOpacity={0.7}>
          <Ionicons name="close" size={28} color={Colors.accentTeal} />
          <Text style={styles.passText}>PASS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.likeButton} activeOpacity={0.7}>
          <Ionicons name="checkmark" size={28} color={Colors.background} />
          <Text style={styles.likeText}>LIKE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  floatingAddButton: {
    position: 'absolute',
    top: 60,
    right: Spacing.lg,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accentTeal,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: Spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  cardWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    width: '100%',
    maxWidth: 360,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  ratingText: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  distance: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  illustrationRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  placeholderBox: {
    flex: 1,
    height: 120,
    backgroundColor: Colors.accentTealLight,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonX: {
    borderColor: Colors.accentRed,
  },
  iconButtonCheck: {
    borderColor: Colors.accentTeal,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    paddingTop: Spacing.lg,
  },
  passButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.accentTeal,
    gap: Spacing.sm,
  },
  passText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.accentTeal,
  },
  likeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.accentTeal,
    gap: Spacing.sm,
  },
  likeText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.background,
  },
});
