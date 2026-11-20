import { PUBLIC_PRODUCT_NAME } from '$app/env/public';
import { useTranslations, type TranslationSchema } from '#lib/i18n/index.ts';

export type TeamMember = TranslationSchema['team']['members'][number];

const members = useTranslations().team.members;

/** Find a founder by the slug used in /team/{slug}. */
export function getMemberBySlug(slug: string): TeamMember | undefined {
	return members.find((m) => m.slug === slug);
}

/** Find a founder by the name used in article bylines. */
export function getMemberByName(name: string): TeamMember | undefined {
	return members.find((m) => m.name === name);
}

export function memberPath(member: TeamMember): string {
	return `/team/${member.slug}`;
}

export function listMembers(): TeamMember[] {
	return members;
}

/** Who an article byline refers to: a founder, the company, or someone else. */
export type Byline = {
	name: string;
	type: 'Person' | 'Organization';
	/** Root-relative page for the author, when the site has one. */
	path?: string;
};

/**
 * Resolve a frontmatter `author` string. "The evidx team" is the company;
 * a founder's name links to their page; any other name is a plain person.
 */
export function resolveByline(name: string | undefined): Byline | undefined {
	if (!name) return undefined;
	if (name.toLowerCase() === `the ${PUBLIC_PRODUCT_NAME} team`.toLowerCase()) {
		return { name, type: 'Organization', path: '/about' };
	}
	const member = getMemberByName(name);
	return { name, type: 'Person', path: member ? memberPath(member) : undefined };
}
