import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import {getLocales} from 'react-native-localize';

// Import translations
import en from './translations/en.json';
import es from './translations/es.json';

const resources = {
  en: {translation: en},
  es: {translation: es},
};

const languageDetector = {
  type: 'languageDetector' as const,
  async: false,
  detect: () => {
    const locales = getLocales();
    return locales[0]?.languageCode || 'en';
  },
  init: () => {},
  cacheUserLanguage: () => {},
};

i18n
  .use(languageDetector as any)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v3',
  });

export default i18n;
