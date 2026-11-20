import { useTranslations } from '#lib/i18n/index.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const t = useTranslations();
	return {
		seo: { title: t.contactPage.title, description: t.contactPage.metaDescription }
	};
};
