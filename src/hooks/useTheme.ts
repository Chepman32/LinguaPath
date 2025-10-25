import {useThemeStore} from '@/store';
import {Theme} from '@/theme';

export const useTheme = (): Theme => {
  return useThemeStore(state => state.theme);
};
