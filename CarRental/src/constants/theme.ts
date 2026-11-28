/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

/**
 * Scandinavian Design System & Theme
 */
export const colors = {
  surface: '#FFFFFF',
  surfaceSecondary: '#EDEDED',
  border: '#E5E5E5',
  primary: '#000000',
  textSecondary: '#4A4A4A',
  blue: '#00B4B6',
  turquoise: '#00B4B6',
  gray: '#EDEDED',
  red: '#CC1100',
  green: '#0F753C',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  full: 9999,
};

export const typography = {
  displayPrice: {
    fontSize: 28,
    fontWeight: '700' as const,
  },
  h1: {
    fontSize: 24,
    fontWeight: '600' as const,
  },
  h2: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  bodyPrimary: {
    fontSize: 16,
  },
  bodySecondary: {
    fontSize: 14,
  },
  caption: {
    fontSize: 12,
  },
};

export const Colors = {
  light: { text: colors.primary, background: '#FFFFFF', tint: colors.turquoise },
  dark: { text: '#FFFFFF', background: '#000000', tint: colors.turquoise },
};
export const Spacing = spacing;