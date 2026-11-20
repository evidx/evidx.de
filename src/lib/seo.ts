import { PUBLIC_MAIL_ADDRESS, PUBLIC_PRODUCT_NAME } from '$app/env/public';
import { listMembers, type Byline, type TeamMember } from '#lib/team.ts';

/**
 * Canonical production origin — used to build absolute canonical and
 * Open Graph URLs. Keep in sync with the `Sitemap:` host in static/robots.txt.
 */
export const SITE_URL = 'https://www.evidx.de';

/** Stable schema.org @id for the organisation, so other JSON-LD blocks can reference it. */
export const ORGANIZATION_ID = 'https://www.evidx.de/#organization';

/** Per-page SEO, supplied by a route's `load` via `page.data.seo`. */
export type Seo = {
	title?: string;
	description?: string;
	type?: 'website' | 'article' | 'profile';
	image?: string;
	publishedTime?: string;
	modifiedTime?: string;
	author?: Byline;
	noindex?: boolean;
	/** BCP 47 language of the page content; defaults to the site language (en). */
	lang?: string;
	/** hreflang alternates for translated pages, including self and x-default. */
	alternates?: { hreflang: string; href: string }[];
	/** Extra JSON-LD blocks for this page, rendered after the site-wide ones. */
	jsonLd?: object[];
};

/** Turn a root-relative path into an absolute URL; pass through absolute URLs. */
export function absoluteUrl(pathOrUrl: string): string {
	return pathOrUrl.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;
}

/** schema.org author for a byline: the organisation by @id, or a Person with a page if known. */
function authorJsonLd(author: Byline) {
	if (author.type === 'Organization') return { '@type': 'Organization', '@id': ORGANIZATION_ID, name: PUBLIC_PRODUCT_NAME };
	return { '@type': 'Person', name: author.name, url: author.path ? absoluteUrl(author.path) : undefined };
}

export function articleJsonLd(seo: Seo, canonicalUrl: string, imageUrl: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: seo.title,
		description: seo.description,
		inLanguage: seo.lang ?? 'en',
		datePublished: seo.publishedTime,
		dateModified: seo.modifiedTime ?? seo.publishedTime,
		author: seo.author ? authorJsonLd(seo.author) : undefined,
		image: imageUrl,
		mainEntityOfPage: canonicalUrl,
		publisher: {
			'@type': 'Organization',
			name: PUBLIC_PRODUCT_NAME,
			logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` }
		}
	};
}

/** Build schema.org Organization JSON-LD for the site (rendered site-wide). */
export function organizationJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': ORGANIZATION_ID,
		name: PUBLIC_PRODUCT_NAME,
		url: `${SITE_URL}/`,
		logo: `${SITE_URL}/images/logo.png`,
		description:
			'Capture, sign, and preserve web content as tamper-evident archives. Built for investigative journalists and newsrooms.',
		email: PUBLIC_MAIL_ADDRESS,
		founder: listMembers().map((member) => ({
			'@type': 'Person',
			'@id': `${SITE_URL}/team/${member.slug}#person`,
			name: member.name,
			url: `${SITE_URL}/team/${member.slug}`
		})),
		// The legal entity behind evidx, as named in the imprint.
		parentOrganization: {
			'@type': 'Organization',
			name: 'DOT STUDIO GmbH',
			url: 'https://www.dot.studio/',
			vatID: 'DE366365261',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Prinzenstraße 85F',
				postalCode: '10696',
				addressLocality: 'Berlin',
				addressCountry: 'DE'
			}
		},
		sameAs: ['https://www.linkedin.com/company/evidx']
	};
}

/** Build schema.org WebSite JSON-LD; Google reads the site name from this on the homepage. */
export function websiteJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		name: PUBLIC_PRODUCT_NAME,
		url: `${SITE_URL}/`,
		inLanguage: 'en',
		publisher: { '@id': ORGANIZATION_ID }
	};
}

/** Build schema.org Person JSON-LD for a founder's page at /team/{slug}. */
export function personJsonLd(member: TeamMember) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': `${SITE_URL}/team/${member.slug}#person`,
		name: member.name,
		url: `${SITE_URL}/team/${member.slug}`,
		image: absoluteUrl(member.photo),
		description: member.bio,
		jobTitle: 'Co-founder',
		worksFor: { '@id': ORGANIZATION_ID },
		sameAs: member.sameAs.length ? member.sameAs : undefined
	};
}

/**
 * Build schema.org BreadcrumbList JSON-LD from an ordered list of crumbs
 * (root first). Powers breadcrumb rich results in search.
 */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: item.url
		}))
	};
}

/** Serialize a JSON-LD object into a <script> tag string for use with {@html}. */
export function jsonLdScriptTag(data: unknown): string {
	return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}<\/script>`;
}
