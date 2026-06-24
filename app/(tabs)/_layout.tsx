import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../constants/ThemeContext';
import { FONTS } from '../../constants/theme';
import { HomeIcon, StarIcon, WalletIcon, UserIcon, SunIcon, MoonIcon, MapPinIcon } from '../../components/svg/illustrations';

function TabIcon({
  IconComponent,
  label,
  focused,
}: {
  IconComponent: React.FC<{ size: number; stroke: string }>;
  label:  string;
  focused: boolean;
}) {
  const { theme: T } = useTheme();
  const c = focused ? T.gold : T.textDim;

  return (
    <View style={styles.tabItem}>
      <View style={[styles.iconWrap, focused && { backgroundColor: T.goldDim }]}>
        <IconComponent size={22} stroke={c} />
      </View>
      <Text style={[styles.tabLabel, { color: c, fontFamily: FONTS.caption }]}>
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { theme: T, isDark, toggleTheme } = useTheme();

  const tabBarHeight = 58 + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle:          { backgroundColor: T.bg1 },
        headerShadowVisible:   false,
        headerTitleStyle:     {
          fontFamily:    FONTS.heading,
          fontSize:      17,
          color:         T.text,
          letterSpacing: -0.4,
        },
        headerTintColor: T.text,
        headerRight: () => (
          <TouchableOpacity
            onPress={toggleTheme}
            style={[styles.themeToggle, { backgroundColor: T.bg3, borderColor: T.border }]}
            activeOpacity={0.8}
          >
            {isDark
              ? <SunIcon  size={18} stroke={T.gold} />
              : <MoonIcon size={18} stroke={T.gold} />
            }
          </TouchableOpacity>
        ),
        tabBarStyle: {
          backgroundColor:  T.bg1,
          borderTopWidth:   1,
          borderTopColor:   T.border,
          height:           tabBarHeight,
          paddingBottom:    insets.bottom,
          paddingTop:       8,
          shadowColor:      '#000',
          shadowOffset:     { width: 0, height: -2 },
          shadowOpacity:    isDark ? 0.4 : 0.06,
          shadowRadius:     8,
          elevation:        8,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'AeroStep',
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={HomeIcon} label="Home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'Rewards',
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={StarIcon} label="Rewards" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={MapPinIcon} label="Map" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={WalletIcon} label="Wallet" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={UserIcon} label="Profile" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    gap:        3,
  },
  iconWrap: {
    width:          40,
    height:         32,
    borderRadius:   10,
    alignItems:     'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize:      10,
    letterSpacing: 0.2,
  },
  themeToggle: {
    width:          36,
    height:         36,
    borderRadius:   10,
    alignItems:     'center',
    justifyContent: 'center',
    marginRight:    16,
    borderWidth:    1,
  },
});
