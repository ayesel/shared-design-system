import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../../primitives/colors';
import { spacing } from '../../../primitives/spacing';
import { fontSize, fontWeight } from '../../../primitives/typography';
import { borderRadius } from '../../../primitives/borders';

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onPress,
}) => {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={[
        styles.base,
        variantStyle.container,
        sizeStyle.container,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? colors.white : colors.teal[600]}
        />
      ) : (
        <Text style={[variantStyle.text, sizeStyle.text]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  disabled: {
    opacity: 0.5,
  },
});

const variantStyles = {
  primary: {
    container: { backgroundColor: colors.teal[600] } as const,
    text: { color: colors.white, fontWeight: fontWeight.medium } as const,
  },
  secondary: {
    container: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.teal[600] } as const,
    text: { color: colors.teal[600], fontWeight: fontWeight.medium } as const,
  },
  ghost: {
    container: { backgroundColor: 'transparent' } as const,
    text: { color: colors.gray[700], fontWeight: fontWeight.medium } as const,
  },
};

const sizeStyles = {
  sm: {
    container: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs } as const,
    text: { fontSize: fontSize.sm } as const,
  },
  md: {
    container: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm } as const,
    text: { fontSize: fontSize.base } as const,
  },
  lg: {
    container: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md } as const,
    text: { fontSize: fontSize.base } as const,
  },
};
