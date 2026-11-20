// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { Seo } from '#lib/seo.ts';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			/** BCP 47 language of the page, set by a route's load; written into <html lang>. */
			lang?: string;
		}
		interface PageData {
			seo?: Seo;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
