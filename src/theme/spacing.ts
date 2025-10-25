// Base unit: 8px
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  huge: 48,

  // Screen padding
  screenPadding: 20,

  // Card spacing
  cardPadding: 16,
  cardMargin: 16,
  cardRadius: 16,

  // Component gaps
  gapSmall: 12,
  gapMedium: 16,
  gapLarge: 24,

  // Border radius
  radiusSmall: 8,
  radiusMedium: 12,
  radiusLarge: 16,
  radiusXLarge: 20,
  radiusRound: 9999,

  // Icon sizes
  iconSmall: 16,
  iconMedium: 24,
  iconLarge: 32,
  iconXLarge: 48,

  // Touch targets (minimum 44x44 for iOS)
  touchTarget: 44,

  // Header heights
  headerHeight: 56,
  tabBarHeight: 64,
};

export type Spacing = typeof spacing;
