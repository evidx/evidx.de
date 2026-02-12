import { error } from '@sveltejs/kit';
import { isLocale } from '$lib/i18n';
import type { Locale } from '$lib/i18n';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ params }) => {
	const lang = params.lang;

	if (!isLocale(lang)) {
		error(404, 'Not found');
	}

	return {
		locale: lang as Locale
	};
};
