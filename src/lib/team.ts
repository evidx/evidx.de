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
