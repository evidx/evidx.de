import { getContext, setContext } from 'svelte';
import { en } from './en';
import { de } from './de';
import type { Locale, TranslationSchema } from './types';

export type { Locale, TranslationSchema };
export { locales, defaultLocale } from './types';

/** All translations keyed by locale — TypeScript ensures both en and de satisfy TranslationSchema. */
export const translations: Record<Locale, TranslationSchema> = { en, de };

const LOCALE_KEY = Symbol('locale');

/** Call in a layout component to provide the locale to all descendant components. */
export function setLocale(locale: Locale): void {
	setContext(LOCALE_KEY, locale);
}

/** Read the current locale from context (must be called during component init). */
export function getLocale(): Locale {
	return getContext<Locale>(LOCALE_KEY);
}

/** Get the translation object for the current locale from context. */
export function useTranslations(): TranslationSchema {
	const locale = getLocale();
	return translations[locale];
}

/** Check whether a string is a supported locale. */
export function isLocale(value: string): value is Locale {
	return value === 'en' || value === 'de';
}
