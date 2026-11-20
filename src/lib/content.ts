import matter from 'gray-matter';
import { Marked } from 'marked';
import markedFootnote from 'marked-footnote';

// One renderer per content language so the footnotes heading is localised.
const renderers: Record<string, Marked> = {
	en: new Marked().use(markedFootnote({ description: 'Footnotes' })),
	de: new Marked().use(markedFootnote({ description: 'Fußnoten' }))
};

// Bundle all markdown files at build time via Vite — no fs needed at runtime.
const modules = import.meta.glob('/src/content/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

export type ContentMeta = {
	title: string;
	description?: string;
	date?: string;
	updated?: string;
	author?: string;
	tags?: string[];
	/** Root-relative path to an Open Graph image for this page. */
	image?: string;
	/** BCP 47 language of the content; defaults to the site language (en). */
	lang?: string;
	/** Slug of this page's translation in the same section, if one exists. */
	translation?: string;
	slug: string;
};

export type ContentPage = ContentMeta & {
	html: string;
};

/** Thrown when a content file does not exist or is an unfinished draft. */
export class ContentNotFoundError extends Error {}

/**
 * A file is published once its frontmatter has a title. Empty or untitled
 * files are drafts: left out of listings and served as 404.
 */
function isPublished(raw: string | undefined): raw is string {
	return !!raw && !!matter(raw).data.title;
}

/** Resolve a content path key from the glob map. */
function getRaw(contentPath: string): string {
	const raw = modules[`/src/content/${contentPath}`];
	if (!isPublished(raw)) throw new ContentNotFoundError(`Content not found: ${contentPath}`);
	return raw;
}

/** Parse raw markdown string into frontmatter + rendered HTML. */
function parse(raw: string, slug: string): ContentPage {
	const { data, content } = matter(raw);
	const marked = renderers[data.lang] ?? renderers.en;
	return {
		title: data.title ?? '',
		description: data.description,
		date: data.date ? new Date(data.date).toISOString().split('T')[0] : undefined,
		updated: data.updated ? new Date(data.updated).toISOString().split('T')[0] : undefined,
		author: data.author,
		tags: data.tags,
		image: data.image,
		lang: data.lang,
		translation: data.translation,
		slug,
		html: marked.parse(content, { async: false }) as string
	};
}

/** Load a single content page by section and slug (e.g. "news", "newsletter-1"). */
export function getPage(section: string, slug: string): ContentPage {
	return parse(getRaw(`${section}/${slug}.md`), slug);
}

/** Load a top-level content page (e.g. "about"). */
export function getTopLevelPage(slug: string): ContentPage {
	return parse(getRaw(`${slug}.md`), slug);
}

/** List all content pages in a section, sorted by date descending. */
export function listPages(section: string): ContentMeta[] {
	const prefix = `/src/content/${section}/`;

	return Object.entries(modules)
		.filter(([key, raw]) => key.startsWith(prefix) && !key.endsWith('/_index.md') && isPublished(raw))
		.map(([key, raw]) => {
			const slug = key.replace(prefix, '').replace(/\.md$/, '');
			const { data } = matter(raw);
			return {
				title: data.title,
				description: data.description,
				date: data.date ? new Date(data.date).toISOString().split('T')[0] : undefined,
				updated: data.updated ? new Date(data.updated).toISOString().split('T')[0] : undefined,
				author: data.author,
				tags: data.tags,
				lang: data.lang,
				translation: data.translation,
				slug
			};
		})
		.sort((a, b) => {
			if (!a.date || !b.date) return 0;
			return b.date.localeCompare(a.date);
		});
}

/** Load the _index.md metadata for a section. */
export function getSectionMeta(section: string): ContentMeta {
	const raw = getRaw(`${section}/_index.md`);
	const { data } = matter(raw);
	return {
		title: data.title ?? section,
		description: data.description,
		slug: section
	};
}
