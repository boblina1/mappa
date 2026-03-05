import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize } from '../constants/colors';
import { TabParamList } from './types';

import ExploreScreen from '../screens/ExploreScreen';
import MapScreen from '../screens/MapScreen';
import CommunityGroupsScreen from '../screens/CommunityGroupsScreen';
import ProfileHistoryScreen from '../screens/ProfileHistoryScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const tabConfig: Record<string, { icon: string; label: string }> = {
  Explore: { icon: 'compass', label: 'FEED\n(Explore/Community)' },
  Map: { icon: 'location', label: 'MAP' },
  Groups: { icon: 'people', label: 'GROUPS' },
  Profile: { icon: 'person', label: 'PROFILE/HISTORY' },
};

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          const config = tabConfig[route.name];
          return (
            <Ionicons
              name={(focused ? config.icon : config.icon + '-outline') as any}
              size={24}
              color={color}
            />
          );
        },
        tabBarLabel: ({ focused, color }) => {
          const config = tabConfig[route.name];
          return (
            <Text style={[styles.tabLabel, { color }]} numberOfLines={2}>
              {config.label}
            </Text>
          );
        },
        tabBarActiveTintColor: Colors.accentTeal,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
      })}
    >
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Groups" component={CommunityGroupsScreen} />
      <Tab.Screen name="Profile" component={ProfileHistoryScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 72,
    paddingBottom: 8,
    paddingTop: 6,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  tabItem: {
    paddingVertical: 2,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 11,
  },
});
