import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Appearance} from 'react-native';
import {ThemeMode} from '@/types';
import {lightTheme, darkTheme, Theme} from '@/theme';

interface ThemeState {
  themeMode: ThemeMode;
  theme: Theme;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const getSystemTheme = (): 'light' | 'dark' => {
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
};

const getThemeFromMode = (mode: ThemeMode): Theme => {
  if (mode === 'auto') {
    return getSystemTheme() === 'dark' ? darkTheme : lightTheme;
  }
  return mode === 'dark' ? darkTheme : lightTheme;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      themeMode: 'auto',
      theme: getThemeFromMode('auto'),

      setThemeMode: (mode: ThemeMode) => {
        set({
          themeMode: mode,
          theme: getThemeFromMode(mode),
        });
      },

      toggleTheme: () => {
        const currentMode = get().themeMode;
        const newMode = currentMode === 'light' ? 'dark' : 'light';
        set({
          themeMode: newMode,
          theme: getThemeFromMode(newMode),
        });
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

// Listen to system theme changes
Appearance.addChangeListener(() => {
  const {themeMode, setThemeMode} = useThemeStore.getState();
  if (themeMode === 'auto') {
    setThemeMode('auto'); // This will refresh the theme
  }
});
