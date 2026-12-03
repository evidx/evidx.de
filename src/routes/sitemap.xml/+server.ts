import { listPages } from '#lib/content.ts';
import { SITE_URL } from '#lib/seo.ts';
import { listMembers } from '#lib/team.ts';
import type { RequestHandler } from './$types';

// Static, indexable routes. News posts are appended dynamically below.
const staticPaths = [
	'/',
	'/about',
	'/news',
	'/partners',
	'/contact',
	'/imprint',
	'/privacy'
];

type Alternate = { hreflang: string; href: string };
type Entry = { loc: string; lastmod?: string; alternates?: Alternate[] };

// Server routes don't inherit prerender from the root layout.
export const prerender = true;

// Always the canonical origin, never the request's: the build-time prerender
// origin and the redirecting apex host must not leak into the sitemap.
export const GET: RequestHandler = () => {
	const origin = SITE_URL;

	const posts = listPages('news');
	const bySlug = new Map(posts.map((p) => [p.slug, p]));

	const entries: Entry[] = [
		...staticPaths.map((path) => ({ loc: `${origin}${path}` })),
		...listMembers().map((member) => ({ loc: `${origin}/team/${member.slug}` })),
		...posts.map((post) => {
			const entry: Entry = {
				loc: `${origin}/news/${post.slug}`,
				lastmod: post.updated ?? post.date
			};
			// hreflang alternates for translated posts; x-default points at English.
			const other = post.translation ? bySlug.get(post.translation) : undefined;
			if (other) {
				const self = { hreflang: post.lang ?? 'en', href: entry.loc };
				const pair = { hreflang: other.lang ?? 'en', href: `${origin}/news/${other.slug}` };
				const en = [self, pair].find((a) => a.hreflang === 'en') ?? self;
				entry.alternates = [self, pair, { hreflang: 'x-default', href: en.href }];
			}
			return entry;
		})
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
	.map(({ loc, lastmod, alternates }) => {
		const lines = [`		<loc>${loc}</loc>`];
		if (lastmod) lines.push(`		<lastmod>${lastmod}</lastmod>`);
		for (const alt of alternates ?? []) {
			lines.push(`		<xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}"/>`);
		}
		return `	<url>\n${lines.join('\n')}\n	</url>`;
	})
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
};
