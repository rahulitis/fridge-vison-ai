import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';
import { Shadows } from '../theme/shadows';
import { Spacing } from '../theme/spacing';

interface RoundedCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
}

export const RoundedCard: React.FC<RoundedCardProps> = ({ children, style }) => {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: Spacing.md,
    marginVertical: Spacing.sm,
    ...Shadows.md,
  },
});

