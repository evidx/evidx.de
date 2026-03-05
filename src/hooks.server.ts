import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	// Redirect to home on 404
	if (response.status === 404) {
		redirect(307, '/');
	}

	return response;
};
