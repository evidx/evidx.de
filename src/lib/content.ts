import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const CONTENT_DIR = path.resolve('src/content');

export type ContentMeta = {
	title: string;
	description?: string;
	date?: string;
	author?: string;
	tags?: string[];
	slug: string;
};

export type ContentPage = ContentMeta & {
	html: string;
};

/** Parse a single markdown file into frontmatter + rendered HTML. */
function parseFile(filePath: string, slug: string): ContentPage {
	const raw = fs.readFileSync(filePath, 'utf-8');
	const { data, content } = matter(raw);
	return {
		title: data.title ?? '',
		description: data.description,
		date: data.date ? new Date(data.date).toISOString().split('T')[0] : undefined,
		author: data.author,
		tags: data.tags,
		slug,
		html: marked.parse(content, { async: false }) as string
	};
}

/** Load a single content page by section and slug (e.g. "news", "newsletter-1"). */
export function getPage(section: string, slug: string): ContentPage {
	const filePath = path.join(CONTENT_DIR, section, `${slug}.md`);
	return parseFile(filePath, slug);
}

/** Load a top-level content page (e.g. "about"). */
export function getTopLevelPage(slug: string): ContentPage {
	const filePath = path.join(CONTENT_DIR, `${slug}.md`);
	return parseFile(filePath, slug);
}

/** List all content pages in a section, sorted by date descending. */
export function listPages(section: string): ContentMeta[] {
	const dir = path.join(CONTENT_DIR, section);
	const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== '_index.md');

	return files
		.map((f) => {
			const slug = f.replace(/\.md$/, '');
			const raw = fs.readFileSync(path.join(dir, f), 'utf-8');
			const { data } = matter(raw);
			return {
				title: data.title ?? slug,
				description: data.description,
				date: data.date ? new Date(data.date).toISOString().split('T')[0] : undefined,
				author: data.author,
				tags: data.tags,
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
	const filePath = path.join(CONTENT_DIR, section, '_index.md');
	const raw = fs.readFileSync(filePath, 'utf-8');
	const { data } = matter(raw);
	return {
		title: data.title ?? section,
		description: data.description,
		slug: section
	};
}
