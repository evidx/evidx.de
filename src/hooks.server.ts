import { redirect } from '@sveltejs/kit';
import { isLocale, defaultLocale } from '$lib/i18n';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	// Extract locale from route params (e.g. /en/..., /de/...)
	const lang = event.params.lang;
	const locale = lang && isLocale(lang) ? lang : defaultLocale;

	// Store locale in event.locals for use in load functions
	event.locals.locale = locale;

	// Set the <html lang="..."> attribute dynamically
	const response = await resolve(event, {
		transformPageChunk: ({ html }) => html.replace('lang="en"', `lang="${locale}"`)
	});

	// Redirect to home on 404
	if (response.status === 404) {
		redirect(307, '/');
	}

	return response;
};
