import { getTopLevelPage } from '#lib/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const page = getTopLevelPage('about');
	const seo = { title: page.title, description: page.description };
	const marker = '<div id="about-team"></div>';
	const idx = page.html.indexOf(marker);
	if (idx === -1) return { ...page, seo, htmlBefore: page.html, htmlAfter: '' };
	return {
		...page,
		seo,
		htmlBefore: page.html.slice(0, idx),
		htmlAfter: page.html.slice(idx + marker.length)
	};
};
