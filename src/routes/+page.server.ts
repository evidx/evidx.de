import { redirect } from '@sveltejs/kit';
import { defaultLocale, isLocale } from '$lib/i18n';
import type { Locale } from '$lib/i18n';
import type { RequestEvent } from './$types';

/** Detect preferred language from Accept-Language header, default to English. */
function detectLocale(event: RequestEvent): Locale {
	const acceptLanguage = event.request.headers.get('accept-language') ?? '';
	// Parse first language tag (e.g. "de-DE,de;q=0.9,en;q=0.8" → "de")
	const preferred = acceptLanguage
		.split(',')
		.map((part) => part.split(';')[0].trim().split('-')[0].toLowerCase())
		.find((lang) => isLocale(lang));

	return preferred ?? defaultLocale;
}

export function load(event: RequestEvent) {
	const locale = detectLocale(event);
	redirect(307, `/${locale}/`);
}
