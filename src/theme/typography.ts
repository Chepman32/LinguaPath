import {Platform, TextStyle} from 'react-native';

const fontFamily = Platform.select({
  ios: {
    regular: 'SF Pro Text',
    medium: 'SF Pro Text',
    semibold: 'SF Pro Text',
    bold: 'SF Pro Text',
    display: 'SF Pro Display',
  },
  android: {
    regular: 'Roboto',
    medium: 'Roboto-Medium',
    semibold: 'Roboto-Medium',
    bold: 'Roboto-Bold',
    display: 'Roboto',
  },
  default: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
    display: 'System',
  },
});

export const typography = {
  // Headings
  h1: {
    fontFamily: fontFamily.display,
    fontSize: 32,
    fontWeight: '700' as TextStyle['fontWeight'],
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  h2: {
    fontFamily: fontFamily.display,
    fontSize: 26,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: fontFamily.display,
    fontSize: 20,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  h4: {
    fontFamily: fontFamily.regular,
    fontSize: 17,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 22,
    letterSpacing: 0,
  },

  // Body text
  bodyLarge: {
    fontFamily: fontFamily.regular,
    fontSize: 17,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMedium: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 21,
    letterSpacing: 0,
  },
  bodySmall: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 18,
    letterSpacing: 0,
  },

  // Learning content
  wordDisplay: {
    fontFamily: fontFamily.regular,
    fontSize: 28,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 36,
    letterSpacing: -0.2,
  },
  translation: {
    fontFamily: fontFamily.regular,
    fontSize: 20,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 26,
    letterSpacing: 0,
  },
  example: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 22,
    letterSpacing: 0,
  },

  // UI elements
  button: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 20,
    letterSpacing: 0.5,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 16,
    letterSpacing: 0.3,
  },
  overline: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 14,
    letterSpacing: 1,
    textTransform: 'uppercase' as TextStyle['textTransform'],
  },
};

export type Typography = typeof typography;
