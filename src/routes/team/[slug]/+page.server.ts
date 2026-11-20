import { error } from '@sveltejs/kit';
import { PUBLIC_PRODUCT_NAME } from '$app/env/public';
import { listPages } from '#lib/content.ts';
import { personJsonLd } from '#lib/seo.ts';
import { getMemberBySlug } from '#lib/team.ts';
import type { PageServerLoad } from './$types';

/** First sentence of a bio, for a meta description that fits search snippets. */
function firstSentence(text: string): string {
	return text.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? text;
}

export const load: PageServerLoad = ({ params }) => {
	const member = getMemberBySlug(params.slug);
	if (!member) error(404, 'Not found');

	return {
		member,
		posts: listPages('news').filter((post) => post.author === member.name),
		seo: {
			title: member.name,
			description: `${member.name}, co-founder of ${PUBLIC_PRODUCT_NAME}. ${firstSentence(member.bio)}`,
			type: 'profile' as const,
			image: member.photo,
			jsonLd: [personJsonLd(member)]
		}
	};
};
