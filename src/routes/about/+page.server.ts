import { getTopLevelPage } from '$lib/content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return getTopLevelPage('about');
};
