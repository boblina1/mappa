import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  Animated as RNAnimated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { Colors, FontSize } from '../constants/colors';

const DOT_RADIUS = 90;
const DOT_COUNT = 7;
const CHECKED_INDICES = [0, 2, 4];

type IntroNav = NativeStackNavigationProp<RootStackParamList, 'Intro'>;

export default function IntroScreen() {
  const navigation = useNavigation<IntroNav>();
  const [scaleAnim] = useState(() => new RNAnimated.Value(1.5));
  const [dotFade] = useState(() => new RNAnimated.Value(1));
  const [iconFade] = useState(() => new RNAnimated.Value(0));

  useEffect(() => {
    RNAnimated.parallel([
      RNAnimated.timing(scaleAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: Platform.OS !== 'web',
      }),
      RNAnimated.timing(dotFade, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: Platform.OS !== 'web',
      }),
      RNAnimated.timing(iconFade, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigation]);

  const centerX = (DOT_RADIUS * 2 + 80) / 2;
  const centerY = centerX;

  const dots = Array.from({ length: DOT_COUNT }, (_, i) => {
    const angle = (i * 360) / DOT_COUNT - 90;
    const rad = (angle * Math.PI) / 180;
    return {
      x: DOT_RADIUS * Math.cos(rad),
      y: DOT_RADIUS * Math.sin(rad),
      checked: CHECKED_INDICES.includes(i),
    };
  });

  return (
    <View style={styles.container}>
      <RNAnimated.View style={[styles.content, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.title}>MAPP</Text>

        <View style={styles.dotsContainer}>
          <View style={styles.connectingCircle} />
          {dots.map((dot, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { left: centerX + dot.x - 8, top: centerY + dot.y - 8 },
                dot.checked && styles.dotChecked,
              ]}
            />
          ))}
          <View style={[styles.centerIconWrapper, { left: centerX - 40, top: centerY - 40 }]}>
            <RNAnimated.View style={[styles.dotPlaceholder, { opacity: dotFade }]}>
              <View style={styles.centralDot} />
            </RNAnimated.View>
            <RNAnimated.View style={[styles.iconOverlay, { opacity: iconFade }]}>
              <Ionicons name="navigate" size={56} color={Colors.accentTeal} />
            </RNAnimated.View>
          </View>
        </View>
      </RNAnimated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: FontSize.xxxl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 60,
  },
  dotsContainer: {
    width: DOT_RADIUS * 2 + 80,
    height: DOT_RADIUS * 2 + 80,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectingCircle: {
    position: 'absolute',
    width: DOT_RADIUS * 2 + 16,
    height: DOT_RADIUS * 2 + 16,
    borderRadius: DOT_RADIUS + 8,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    left: 32,
    top: 32,
  },
  dot: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.border,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dotChecked: {
    backgroundColor: Colors.accentTeal,
    borderColor: Colors.accentTeal,
  },
  centerIconWrapper: {
    position: 'absolute',
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotPlaceholder: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accentTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centralDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.background,
  },
  iconOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
