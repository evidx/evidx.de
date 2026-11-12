import { getPage } from '$lib/content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const post = getPage('news', params.slug);
	return {
		...post,
		seo: {
			title: post.title,
			description: post.description,
			type: 'article' as const,
			image: post.image,
			publishedTime: post.date,
			modifiedTime: post.updated,
			author: post.author
		}
	};
};
