import { listPages, getSectionMeta } from '$lib/content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		meta: getSectionMeta('news'),
		posts: listPages('news')
	};
};
