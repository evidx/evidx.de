<script lang="ts">
	import '../app.css';
	import Favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { PUBLIC_PRODUCT_NAME } from '$env/static/public';
	import { useTranslations } from '$lib/i18n';
	import { SITE_URL } from '$lib/seo';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();

	const t = useTranslations();

	const canonical = $derived(SITE_URL + page.url.pathname);
	const ogImage = `${SITE_URL}/og.png`;
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon.png" />
	<link rel="icon" type="image/svg+xml" href={Favicon} />
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<link rel="canonical" href={canonical} />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={PUBLIC_PRODUCT_NAME} />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta property="og:image" content={ogImage} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={t.meta.title} />
	<meta name="twitter:description" content={t.meta.description} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
