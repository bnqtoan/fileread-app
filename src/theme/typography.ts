import { Platform, TextStyle } from 'react-native';

const monoFont = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

const sansFont = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

export const typography = {
  display: {
    fontFamily: sansFont,
    fontSize: 24,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 31,
  },
  title: {
    fontFamily: sansFont,
    fontSize: 18,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 25,
  },
  body: {
    fontFamily: sansFont,
    fontSize: 15,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 22,
  },
  code: {
    fontFamily: monoFont,
    fontSize: 14,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 22,
  },
  caption: {
    fontFamily: sansFont,
    fontSize: 12,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 17,
  },
  micro: {
    fontFamily: sansFont,
    fontSize: 10,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 12,
  },
} as const;

export type Typography = typeof typography;
