import React from 'react';
import { colors } from '../../../primitives/colors';
import { spacing } from '../../../primitives/spacing';
import { fontSize, fontWeight } from '../../../primitives/typography';
import { borderRadius } from '../../../primitives/borders';

export interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

const variantStyles: Record<string, { backgroundColor: string; color: string }> = {
  default: { backgroundColor: colors.gray[100], color: colors.gray[700] },
  success: { backgroundColor: colors.green[50], color: colors.green[700] },
  warning: { backgroundColor: colors.amber[50], color: colors.amber[700] },
  error: { backgroundColor: colors.red[50], color: colors.red[700] },
  info: { backgroundColor: colors.teal[50], color: colors.teal[700] },
};

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'default' }) => {
  return (
    <span
      style={{
        ...variantStyles[variant],
        display: 'inline-flex',
        alignItems: 'center',
        padding: `${spacing.xxs}px ${spacing.xs}px`,
        fontSize: fontSize.xs,
        fontWeight: fontWeight.medium,
        borderRadius: borderRadius.full,
        lineHeight: 1.5,
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {label}
    </span>
  );
};
