import {Language} from '@/types';
import {insertLanguage} from '../queries/languageQueries';

const languages: Language[] = [
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    difficulty: 1,
    learnerCount: '2.5M+',
    available: true,
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    difficulty: 1,
    learnerCount: '2M+',
    available: true,
  },
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    difficulty: 2,
    learnerCount: '1.8M+',
    available: true,
  },
  {
    code: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    difficulty: 1,
    learnerCount: '1.5M+',
    available: true,
  },
  {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇵🇹',
    difficulty: 1,
    learnerCount: '1.2M+',
    available: true,
  },
  {
    code: 'ru',
    name: 'Russian',
    nativeName: 'Русский',
    flag: '🇷🇺',
    difficulty: 3,
    learnerCount: '900K+',
    available: true,
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    difficulty: 3,
    learnerCount: '1.3M+',
    available: true,
  },
  {
    code: 'zh',
    name: 'Chinese',
    nativeName: '中文',
    flag: '🇨🇳',
    difficulty: 3,
    learnerCount: '1.1M+',
    available: true,
  },
  {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    difficulty: 3,
    learnerCount: '800K+',
    available: true,
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇸🇦',
    difficulty: 3,
    learnerCount: '600K+',
    available: true,
  },
];

export const seedLanguages = async (): Promise<void> => {
  for (const language of languages) {
    await insertLanguage(language);
  }
};
