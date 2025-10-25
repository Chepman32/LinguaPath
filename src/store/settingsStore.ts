import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Settings} from '@/types';

interface SettingsState extends Settings {
  updateSettings: (settings: Partial<Settings>) => void;
  resetSettings: () => void;
}

const defaultSettings: Settings = {
  theme: 'auto',
  dailyGoalMinutes: 15,
  reminderEnabled: false,
  audioAutoPlay: true,
  showTranslations: true,
  soundEffects: true,
  hapticFeedback: true,
  fontSize: 'medium',
  animations: 'full',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,

      updateSettings: (settingsUpdate: Partial<Settings>) => {
        set(state => ({...state, ...settingsUpdate}));
      },

      resetSettings: () => {
        set(defaultSettings);
      },
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
