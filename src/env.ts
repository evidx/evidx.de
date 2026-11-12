import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_PRODUCT_NAME: {
		public: true,
		static: true,
		description: 'Product name shown in the header, footer, page titles and legal pages'
	},
	PUBLIC_MAIL_ADDRESS: {
		public: true,
		static: true,
		description: 'Contact email address shown in the footer, CTA and legal pages'
	}
});
