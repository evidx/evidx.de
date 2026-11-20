import { en } from './en';
import { deShell } from './de';
import type { ShellTranslation, TranslationSchema } from './types';

export type { ShellTranslation, TranslationSchema };

/** Get the English translations. */
export function useTranslations(): TranslationSchema {
	return en;
}

/** Get the header, footer and article chrome for a page language; English unless translated. */
export function useShellTranslations(lang: string | undefined): ShellTranslation {
	return lang === 'de' ? deShell : en;
}
