'use client';

import { useLanguage } from '@/context/LanguageContext';
import { pressText } from '@/data/pressText';
import type { Localized } from '@/data/press';

export function usePress() {
  const { language } = useLanguage();
  return { language, text: pressText[language], l: (value: Localized) => value[language] };
}
