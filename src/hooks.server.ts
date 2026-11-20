import type { Handle } from '@sveltejs/kit/hooks';

const DEFAULT_LANG = 'en';

/**
 * Write the page language into <html lang>. Routes with non-English content
 * set `event.locals.lang` in their load function; everything else is English.
 * The chunk transform runs after load, so the value is already known.
 */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.lang ?? DEFAULT_LANG)
	});
