import { error, redirect } from '@sveltejs/kit';
import { ContentNotFoundError, getPage, type ContentPage } from '#lib/content.ts';
import { generatedOgImage } from '#lib/og.ts';
import { SITE_URL } from '#lib/seo.ts';
import { resolveByline } from '#lib/team.ts';
import type { PageServerLoad } from './$types';

// Old slugs that moved — permanent redirects to preserve inbound links.
const redirects: Record<string, string> = {
	'private-release-german-legal-framework-web-archives': 'web-archives-german-courts-legal-framework'
};

export const load: PageServerLoad = ({ params, locals }) => {
	const target = redirects[params.slug];
	if (target) redirect(301, `/news/${target}`);

	let post: ContentPage;
	try {
		post = getPage('news', params.slug);
	} catch (e) {
		if (e instanceof ContentNotFoundError) error(404, 'Not found');
		throw e;
	}
	locals.lang = post.lang;

	// hreflang alternates when a translation exists; x-default points at English.
	let alternates: { hreflang: string; href: string }[] | undefined;
	if (post.translation) {
		const other = getPage('news', post.translation);
		const self = { hreflang: post.lang ?? 'en', href: `${SITE_URL}/news/${post.slug}` };
		const pair = { hreflang: other.lang ?? 'en', href: `${SITE_URL}/news/${other.slug}` };
		const en = [self, pair].find((a) => a.hreflang === 'en') ?? self;
		alternates = [self, pair, { hreflang: 'x-default', href: en.href }];
	}

	const byline = resolveByline(post.author);

	return {
		...post,
		byline,
		seo: {
			title: post.title,
			description: post.description,
			type: 'article' as const,
			image: post.image ?? generatedOgImage(post.slug),
			publishedTime: post.date,
			modifiedTime: post.updated,
			author: byline,
			lang: post.lang,
			alternates
		}
	};
};
