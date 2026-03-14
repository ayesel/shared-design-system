import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../primitives/colors';
import { spacing } from '../../../primitives/spacing';
import { fontSize, fontWeight } from '../../../primitives/typography';
import { borderRadius } from '../../../primitives/borders';

export interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

const variantStyles = {
  default: { bg: colors.gray[100], text: colors.gray[700] },
  success: { bg: colors.green[50], text: colors.green[700] },
  warning: { bg: colors.amber[50], text: colors.amber[700] },
  error: { bg: colors.red[50], text: colors.red[700] },
  info: { bg: colors.teal[50], text: colors.teal[700] },
};

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'default' }) => {
  const style = variantStyles[variant];

  return (
    <View
      style={[styles.container, { backgroundColor: style.bg }]}
      accessibilityRole="text"
    >
      <Text style={[styles.label, { color: style.text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
  },
  label: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
});
