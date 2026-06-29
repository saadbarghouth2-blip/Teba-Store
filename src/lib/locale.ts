export const getLocale = (language?: string) =>
  language?.toLowerCase().startsWith('en') ? 'en' : 'ar';

export const isEnglishLanguage = (language?: string) => getLocale(language) === 'en';

export const pickLocalized = <T>(
  language: string | undefined,
  values: { ar: T; en: T }
): T => values[getLocale(language)];
