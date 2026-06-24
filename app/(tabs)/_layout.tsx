import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { P, FONTS } from '../../constants/theme';

// ── Minimal monochromatic SF-style icons ──

function HomeIcon({ color, size = 22 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V10.5Z"
        fill={color}
      />
    </Svg>
  );
}

function RewardsIcon({ color, size = 22 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2L14.09 8.26L21 9L15.64 13.97L17.18 21L12 17.77L6.82 21L8.36 13.97L3 9L9.91 8.26L12 2Z"
        fill={color}
      />
    </Svg>
  );
}

function WalletIcon({ color, size = 22 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="5" width="20" height="16" rx="3" fill={color} opacity={0.18} />
      <Path
        d="M2 8H22M2 8V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8M2 8V7C2 5.9 2.9 5 4 5H20C21.1 5 22 5.9 22 7V8"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <Circle cx="17" cy="14" r="2" fill={color} />
    </Svg>
  );
}

function ProfileIcon({ color, size = 22 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" fill={color} />
      <Path
        d="M4 20C4 16.69 7.58 14 12 14C16.42 14 20 16.69 20 20"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

function TabIcon({
  IconComponent,
  label,
  focused,
}: {
  IconComponent: React.FC<{ color: string; size?: number }>;
  label: string;
  focused: boolean;
}) {
  const scale = useSharedValue(focused ? 1 : 0.92);

  React.useEffect(() => {
    scale.value = withSpring(focused ? 1.05 : 0.92, { damping: 12, stiffness: 280 });
  }, [focused]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const activeColor   = P.text;        // near-black
  const inactiveColor = P.textMuted;   // grey
  const color = focused ? activeColor : inactiveColor;

  return (
    <Animated.View style={[styles.tabItem, animStyle]}>
      <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
        <IconComponent color={color} size={22} />
      </View>
      <Text style={[styles.tabLabel, { color }]}>{label}</Text>
    </Animated.View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: P.bg,
          borderTopWidth:  1,
          borderTopColor:  P.border,
          height:          56 + insets.bottom,
          paddingBottom:   insets.bottom,
          paddingTop:      8,
          shadowColor:     '#000000',
          shadowOffset:    { width: 0, height: -2 },
          shadowOpacity:   0.04,
          shadowRadius:    4,
          elevation:       4,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={HomeIcon} label="Home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={RewardsIcon} label="Rewards" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={WalletIcon} label="Wallet" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={ProfileIcon} label="Profile" focused={focused} />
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
    height:         30,
    borderRadius:   8,
    alignItems:     'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: P.bgMid,
  },
  tabLabel: {
    fontFamily:    FONTS.caption,
    fontSize:      10,
    letterSpacing: 0.1,
  },
});
