import mizLogo from '#lib/assets/miz-logo_v0_schrift_unten_GRAU-ROT.png';
import prototypeFundLogo from '#lib/assets/Prototype_Fund_Logo_2025.svg';

export type Partner = {
	name: string;
	url: string;
	logo: string;
	/** What the partner did for the project; facts as stated on the About page. */
	description: string;
};

/** Organisations supporting the project, shown on the homepage strip and /partners. */
export const partners: Partner[] = [
	{
		name: 'MIZ Babelsberg',
		url: 'https://www.miz-babelsberg.de',
		logo: mizLogo,
		description:
			'In December 2025, the Media Innovation Center Babelsberg invested in the project to develop a sustainable business plan and a product for investigative journalism.'
	},
	{
		name: 'Prototype Fund',
		url: 'https://prototypefund.de',
		logo: prototypeFundLogo,
		description:
			'In 2021, an open-source software research grant from the Prototype Fund, the German Federal Ministry of Education and Research (BMBF, grant number 01IS21S26) and the Open Knowledge Foundation funded the prototype that evidx grew out of.'
	}
];
