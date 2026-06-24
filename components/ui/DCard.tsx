import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { P, SHADOW } from '../../constants/theme';

interface MinimalCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  radius?: number;
  elevated?: boolean;
}

/**
 * MinimalCard — clean white card with thin grey border.
 * ChatGPT-inspired: flat, light, no colour, no gradients.
 */
export default function DCard({
  children,
  style,
  radius = 14,
  elevated = false,
}: MinimalCardProps) {
  return (
    <View
      style={[
        styles.card,
        { borderRadius: radius },
        elevated ? SHADOW.card : styles.bordered,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: P.bgCard,
    padding: 16,
  },
  bordered: {
    borderWidth: 1,
    borderColor: P.border,
  },
});
