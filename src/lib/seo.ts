import { PUBLIC_PRODUCT_NAME } from '$env/static/public';

/**
 * Canonical production origin — used to build absolute canonical and
 * Open Graph URLs. Keep in sync with the `Sitemap:` host in static/robots.txt.
 */
export const SITE_URL = 'https://evidx.de';

/** Per-page SEO, supplied by a route's `load` via `page.data.seo`. */
export type Seo = {
	title?: string;
	description?: string;
	type?: 'website' | 'article';
	image?: string;
	publishedTime?: string;
	author?: string;
	noindex?: boolean;
};

/** Turn a root-relative path into an absolute URL; pass through absolute URLs. */
export function absoluteUrl(pathOrUrl: string): string {
	return pathOrUrl.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;
}

export function articleJsonLd(seo: Seo, canonicalUrl: string, imageUrl: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: seo.title,
		description: seo.description,
		datePublished: seo.publishedTime,
		dateModified: seo.publishedTime,
		author: seo.author ? { '@type': 'Person', name: seo.author } : undefined,
		image: imageUrl,
		mainEntityOfPage: canonicalUrl,
		publisher: {
			'@type': 'Organization',
			name: PUBLIC_PRODUCT_NAME,
			logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` }
		}
	};
}
