import { error, redirect } from '@sveltejs/kit';
import { isLocale } from '$lib/i18n';
import type { Locale } from '$lib/i18n';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ params, url }) => {
	const lang = params.lang;

	if (!isLocale(lang)) {
		error(404, 'Not found');
	}

	// Force English only for now
	if (lang !== 'en') {
		redirect(307, url.pathname.replace(`/${lang}`, '/en'));
	}

	return {
		locale: lang as Locale
	};
};
