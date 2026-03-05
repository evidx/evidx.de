import { getTopLevelPage } from '$lib/content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const page = getTopLevelPage('about');
	const marker = '<div id="about-team"></div>';
	const idx = page.html.indexOf(marker);
	if (idx === -1) return { ...page, htmlBefore: page.html, htmlAfter: '' };
	return {
		...page,
		htmlBefore: page.html.slice(0, idx),
		htmlAfter: page.html.slice(idx + marker.length)
	};
};
