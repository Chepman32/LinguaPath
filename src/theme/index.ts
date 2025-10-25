import {LightColors, DarkColors, ColorScheme} from './colors';
import {typography, Typography} from './typography';
import {spacing, Spacing} from './spacing';
import {shadows, Shadows} from './shadows';

export interface Theme {
  colors: ColorScheme;
  typography: Typography;
  spacing: Spacing;
  shadows: Shadows;
  isDark: boolean;
}

export const lightTheme: Theme = {
  colors: LightColors,
  typography,
  spacing,
  shadows,
  isDark: false,
};

export const darkTheme: Theme = {
  colors: DarkColors,
  typography,
  spacing,
  shadows,
  isDark: true,
};

export {LightColors, DarkColors, typography, spacing, shadows};
export type {ColorScheme, Typography, Spacing, Shadows};
