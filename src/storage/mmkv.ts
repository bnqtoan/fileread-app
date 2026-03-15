import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'fileread-storage',
});

export const STORAGE_KEYS = {
  FILE_HISTORY: 'file-history',
  THEME: 'theme',
} as const;
