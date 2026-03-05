import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/SearchBar';
import { mapMarkers, SAN_DIEGO_REGION } from '../constants/mockData';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/colors';

function NativeMap() {
  const MapView = require('react-native-maps').default;
  const { Marker } = require('react-native-maps');
  return (
    <MapView style={styles.map} initialRegion={SAN_DIEGO_REGION} showsUserLocation>
      {mapMarkers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          title={marker.title}
        >
          <View
            style={[
              styles.markerDot,
              { backgroundColor: marker.type === 'red' ? Colors.accentRed : Colors.accentTeal },
            ]}
          />
        </Marker>
      ))}
      <Marker coordinate={{ latitude: SAN_DIEGO_REGION.latitude, longitude: SAN_DIEGO_REGION.longitude }}>
        <View style={styles.cityLabel}>
          <Text style={styles.cityLabelText}>San Diego</Text>
        </View>
      </Marker>
    </MapView>
  );
}

function WebMap() {
  return (
    <View style={styles.webMapContainer}>
      <Text style={styles.webCityLabel}>San Diego</Text>
      {mapMarkers.map((marker) => {
        const xPct = ((marker.longitude - (-117.2)) / 0.1) * 100;
        const yPct = ((32.75 - marker.latitude) / 0.08) * 100;
        return (
          <View
            key={marker.id}
            style={[
              styles.markerDot,
              {
                position: 'absolute',
                backgroundColor: marker.type === 'red' ? Colors.accentRed : Colors.accentTeal,
                left: `${Math.min(Math.max(xPct, 5), 90)}%` as any,
                top: `${Math.min(Math.max(yPct, 5), 90)}%` as any,
              },
            ]}
          />
        );
      })}
      <Ionicons name="location" size={36} color={Colors.accentTeal} style={styles.webCenterPin} />
    </View>
  );
}

export default function GroupDetailMapScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mapWrapper}>
        {Platform.OS === 'web' ? <WebMap /> : <NativeMap />}

        <View style={styles.floatingControls}>
          <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
            <Ionicons name="add" size={28} color={Colors.background} />
          </TouchableOpacity>
          <View style={styles.searchWrapper}>
            <SearchBar placeholder="Search for a place" value={searchQuery} onChangeText={setSearchQuery} />
          </View>
        </View>
      </View>

      <View style={styles.contextTitle}>
        <Text style={styles.contextTitleText}>Animals</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mapWrapper: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  markerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  cityLabel: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  cityLabelText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  webMapContainer: {
    flex: 1,
    backgroundColor: '#E8EFE8',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webCityLabel: {
    fontSize: 28,
    fontWeight: '300',
    color: Colors.textMuted,
    opacity: 0.5,
  },
  webCenterPin: {
    position: 'absolute',
  },
  floatingControls: {
    position: 'absolute',
    top: Spacing.lg,
    left: Spacing.lg,
    right: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accentTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchWrapper: {
    flex: 1,
  },
  contextTitle: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  contextTitleText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});
