import { listPages } from '$lib/content';
import type { RequestHandler } from './$types';

// Static, indexable routes. News posts are appended dynamically below.
const staticPaths = [
	'/',
	'/about',
	'/news',
	'/imprint',
	'/privacy'
];

type Entry = { loc: string; lastmod?: string };

export const GET: RequestHandler = ({ url }) => {
	const origin = url.origin;

	const entries: Entry[] = [
		...staticPaths.map((path) => ({ loc: `${origin}${path}` })),
		...listPages('news').map((post) => ({
			loc: `${origin}/news/${post.slug}`,
			lastmod: post.updated ?? post.date
		}))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
	.map(
		({ loc, lastmod }) =>
			`	<url>\n		<loc>${loc}</loc>${lastmod ? `\n		<lastmod>${lastmod}</lastmod>` : ''}\n	</url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
};
