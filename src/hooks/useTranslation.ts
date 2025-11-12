import { useLanguageStore, Language } from '../store/languageStore';
import { translations } from '../utils/translations';

export interface UseTranslationReturn {
  t: typeof translations.en;
  language: Language;
}

export const useTranslation = (): UseTranslationReturn => {
  const { language } = useLanguageStore();
  const t = translations[language];

  return { t, language };
};

