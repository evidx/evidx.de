import { error, redirect } from '@sveltejs/kit';
import { ContentNotFoundError, getPage, listPages, type ContentPage } from '#lib/content.ts';
import { generatedOgImage } from '#lib/og.ts';
import { SITE_URL } from '#lib/seo.ts';
import { resolveByline } from '#lib/team.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

// Old slugs that moved, kept so inbound links still land. The static build
// turns each into an instant meta refresh, which search engines treat as permanent.
const redirects: Record<string, string> = {
	'private-release-german-legal-framework-web-archives': 'web-archives-german-courts-legal-framework'
};

// Prerender every published post and old slug, whether or not a page links to it.
export const entries: EntryGenerator = () => [
	...listPages('news').map((post) => ({ slug: post.slug })),
	...Object.keys(redirects).map((slug) => ({ slug }))
];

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
