import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { DiscoverScreen } from '../screens/DiscoverScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator();

function PlaceholderScreen() {
  return <View style={{ flex: 1, backgroundColor: colors.bg }} />;
}

export function RootTabs() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarLabelStyle: styles.label,
          tabBarActiveTintColor: colors.brand,
          tabBarInactiveTintColor: colors.textSubtle,
          tabBarStyle: styles.bar,
          tabBarIcon: ({ color, focused, size }) => {
            const iconName = iconFor(route.name, focused);
            return <Ionicons name={iconName} size={size ?? 22} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Discover" component={DiscoverScreen} />
        <Tab.Screen name="Search" component={PlaceholderScreen} />
        <Tab.Screen name="Saved" component={PlaceholderScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function iconFor(name: string, focused: boolean): keyof typeof Ionicons.glyphMap {
  switch (name) {
    case 'Discover':
      return focused ? 'compass' : 'compass-outline';
    case 'Search':
      return focused ? 'search' : 'search-outline';
    case 'Saved':
      return focused ? 'bookmark' : 'bookmark-outline';
    case 'Profile':
      return focused ? 'person-circle' : 'person-circle-outline';
    default:
      return 'ellipse-outline';
  }
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.bg,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    height: Platform.OS === 'ios' ? 86 : 64,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});
