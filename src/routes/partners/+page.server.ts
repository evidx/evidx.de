import { useTranslations } from '#lib/i18n/index.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const t = useTranslations();
	return {
		seo: { title: t.partnersPage.title, description: t.partnersPage.metaDescription }
	};
};
