import { PUBLIC_PRODUCT_NAME } from '$app/env/public';
import { getPage, getSectionMeta, listPages } from '#lib/content.ts';
import { SITE_URL } from '#lib/seo.ts';
import type { RequestHandler } from './$types';

const FEED_URL = `${SITE_URL}/news/feed.xml`;

function escapeXml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** Feed readers resolve nothing against the site, so root-relative links must be absolute. */
function absolutiseLinks(html: string): string {
	return html.replace(/(href|src)="\/(?!\/)/g, `$1="${SITE_URL}/`);
}

/** CDATA cannot contain its own terminator; split it if an article ever does. */
function cdata(text: string): string {
	return `<![CDATA[${text.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

/** RSS 2.0 dates are RFC 822; frontmatter dates are ISO days. */
function rfc822(isoDate: string): string {
	return new Date(isoDate).toUTCString();
}

// Server routes don't inherit prerender from the root layout.
export const prerender = true;

export const GET: RequestHandler = () => {
	const section = getSectionMeta('news');
	const posts = listPages('news').filter((post) => post.date);
	const latest = posts[0]?.updated ?? posts[0]?.date;

	const items = posts.map((meta) => {
		const post = getPage('news', meta.slug);
		const link = `${SITE_URL}/news/${post.slug}`;
		const lines = [
			`<title>${escapeXml(post.title)}</title>`,
			`<link>${link}</link>`,
			`<guid isPermaLink="true">${link}</guid>`,
			`<pubDate>${rfc822(post.date!)}</pubDate>`
		];
		if (post.author) lines.push(`<dc:creator>${escapeXml(post.author)}</dc:creator>`);
		if (post.description) lines.push(`<description>${escapeXml(post.description)}</description>`);
		lines.push(`<content:encoded>${cdata(absolutiseLinks(post.html))}</content:encoded>`);
		return `\t\t<item>\n${lines.map((l) => `\t\t\t${l}`).join('\n')}\n\t\t</item>`;
	});

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
	<channel>
		<title>${escapeXml(`${section.title} — ${PUBLIC_PRODUCT_NAME}`)}</title>
		<link>${SITE_URL}/news</link>
		<description>${escapeXml(section.description ?? '')}</description>
		<language>en</language>
		<atom:link href="${FEED_URL}" rel="self" type="application/rss+xml"/>
${latest ? `\t\t<lastBuildDate>${rfc822(latest)}</lastBuildDate>\n` : ''}${items.join('\n')}
	</channel>
</rss>`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
	});
};
