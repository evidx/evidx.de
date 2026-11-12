import { listPages, getSectionMeta } from '#lib/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const meta = getSectionMeta('news');
	return {
		meta,
		posts: listPages('news'),
		seo: {
			title: meta.title,
			description: meta.description
		}
	};
};
