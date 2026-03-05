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
import {
  mapMarkers,
  memberMarkers,
  SAN_DIEGO_REGION,
} from '../constants/mockData';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/colors';

function NativeMap() {
  const MapView = require('react-native-maps').default;
  const { Marker } = require('react-native-maps');
  const MARKER_COLORS: Record<string, string> = {
    teal: '#5BA4A4',
    red: '#D32F2F',
  };
  return (
    <MapView style={styles.map} initialRegion={SAN_DIEGO_REGION} showsUserLocation>
      {mapMarkers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          title={marker.title}
          pinColor={MARKER_COLORS[marker.type]}
        />
      ))}
      {memberMarkers.map((member) => (
        <Marker
          key={member.id}
          coordinate={{ latitude: member.latitude, longitude: member.longitude }}
          title={member.name}
        >
          <View style={styles.avatarMarker}>
            <View style={styles.avatarCircle} />
          </View>
        </Marker>
      ))}
    </MapView>
  );
}

function WebMap() {
  return (
    <View style={styles.webMapContainer}>
      <View style={styles.webMapGrid}>
        <Text style={styles.webCityLabel}>San Diego</Text>
        {mapMarkers.map((marker) => {
          const xPct = ((marker.longitude - (-117.2)) / 0.1) * 100;
          const yPct = ((32.75 - marker.latitude) / 0.08) * 100;
          return (
            <View
              key={marker.id}
              style={[
                styles.webMarker,
                {
                  backgroundColor: marker.type === 'red' ? Colors.accentRed : Colors.accentTeal,
                  left: `${Math.min(Math.max(xPct, 5), 90)}%` as any,
                  top: `${Math.min(Math.max(yPct, 5), 90)}%` as any,
                },
              ]}
            >
              <Text style={styles.webMarkerLabel}>{marker.title}</Text>
            </View>
          );
        })}
        <Ionicons name="location" size={36} color={Colors.accentTeal} style={styles.webCenterPin} />
      </View>
    </View>
  );
}

export default function MapScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>MAP</Text>
        <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
          <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <SearchBar placeholder="Search and Folders" value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      <View style={styles.mapContainer}>
        {Platform.OS === 'web' ? <WebMap /> : <NativeMap />}
      </View>

      <View style={styles.filterBar}>
        <Text style={styles.filterText} numberOfLines={1}>
          CURRENT LOCATION: San Diego | FOLDERS: Animals (Active), Urbex (Active)
        </Text>
        <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
          <Text style={styles.filterButtonText}>FILTER</Text>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  header: {
    fontSize: FontSize.xxxl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bellButton: {
    padding: Spacing.sm,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  mapContainer: {
    flex: 1,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  avatarMarker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.accentTeal,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  webMapContainer: {
    flex: 1,
    backgroundColor: '#E8EFE8',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  webMapGrid: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  webCityLabel: {
    fontSize: 28,
    fontWeight: '300',
    color: Colors.textMuted,
    opacity: 0.5,
  },
  webMarker: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Colors.background,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  webMarkerLabel: {
    position: 'absolute',
    top: -18,
    left: -20,
    width: 60,
    fontSize: 8,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  webCenterPin: {
    position: 'absolute',
  },
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.md,
  },
  filterText: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  filterButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.accentTeal,
  },
  filterButtonText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.accentTeal,
  },
});
