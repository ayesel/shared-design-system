import React from 'react';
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
  onClick?: () => void;
}

const variantStyles: Record<string, React.CSSProperties> = {
  primary: {
    backgroundColor: colors.teal[600],
    color: colors.white,
    border: 'none',
  },
  secondary: {
    backgroundColor: 'transparent',
    color: colors.teal[600],
    border: `1px solid ${colors.teal[600]}`,
  },
  ghost: {
    backgroundColor: 'transparent',
    color: colors.gray[700],
    border: 'none',
  },
};

const sizeStyles: Record<string, React.CSSProperties> = {
  sm: { padding: `${spacing.xs}px ${spacing.sm}px`, fontSize: fontSize.sm },
  md: { padding: `${spacing.sm}px ${spacing.md}px`, fontSize: fontSize.base },
  lg: { padding: `${spacing.md}px ${spacing.lg}px`, fontSize: fontSize.base },
};

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        fontWeight: fontWeight.medium,
        borderRadius: borderRadius.md,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'background-color 150ms ease, opacity 150ms ease',
        lineHeight: 1.5,
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {loading ? 'Loading...' : label}
    </button>
  );
};
