import { en } from './en';
import type { TranslationSchema } from './types';

export type { TranslationSchema };

/** Get the English translations. */
export function useTranslations(): TranslationSchema {
	return en;
}
