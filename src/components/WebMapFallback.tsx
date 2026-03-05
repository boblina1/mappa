import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/colors';

interface MarkerData {
  id: string;
  latitude: number;
  longitude: number;
  title: string;
  type?: 'teal' | 'red';
}

interface WebMapFallbackProps {
  markers?: MarkerData[];
  showCityLabel?: boolean;
  cityLabel?: string;
}

export default function WebMapFallback({ markers = [], showCityLabel = true, cityLabel = 'San Diego' }: WebMapFallbackProps) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://api.mapbox.com/styles/v1/mapbox/light-v11/static/-117.1611,32.7157,12,0/600x400@2x?access_token=pk.placeholder' }}
        style={styles.mapImage}
        defaultSource={undefined}
      />
      <View style={styles.mapOverlay}>
        {showCityLabel && (
          <Text style={styles.cityLabel}>{cityLabel}</Text>
        )}
        <View style={styles.markersContainer}>
          {markers.map((marker) => (
            <View
              key={marker.id}
              style={[
                styles.marker,
                {
                  backgroundColor: marker.type === 'red' ? Colors.accentRed : Colors.accentTeal,
                  left: `${((marker.longitude + 117.2) / 0.1) * 100}%` as any,
                  top: `${((32.75 - marker.latitude) / 0.08) * 100}%` as any,
                },
              ]}
            />
          ))}
        </View>
        <Ionicons name="location" size={40} color={Colors.accentTeal} style={styles.centerPin} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F0E8',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 300,
  },
  mapImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.3,
  },
  mapOverlay: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cityLabel: {
    fontSize: FontSize.xl,
    fontWeight: '600',
    color: Colors.textPrimary,
    opacity: 0.6,
    position: 'absolute',
    top: '35%',
  },
  markersContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  marker: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  centerPin: {
    position: 'absolute',
  },
});
