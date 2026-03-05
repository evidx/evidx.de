import { listPages, getSectionMeta } from '$lib/content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		meta: getSectionMeta('tools'),
		tools: listPages('tools')
	};
};
