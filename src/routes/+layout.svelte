<script lang="ts">
	import '../app.css';
	import Favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { PUBLIC_PRODUCT_NAME } from '$app/env/public';
	import { useTranslations } from '#lib/i18n/index.ts';
	import {
		SITE_URL,
		absoluteUrl,
		articleJsonLd,
		organizationJsonLd,
		breadcrumbJsonLd,
		jsonLdScriptTag,
		type Seo
	} from '#lib/seo.ts';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children } = $props();

	const t = useTranslations();

	const seo = $derived(page.data.seo ?? ({} as Seo));
	const title = $derived(seo.title ? `${seo.title} — ${PUBLIC_PRODUCT_NAME}` : t.meta.title);
	const description = $derived(seo.description ?? t.meta.description);
	const ogType = $derived(seo.type ?? 'website');
	const canonical = $derived(SITE_URL + page.url.pathname);
	const ogImage = $derived(seo.image ? absoluteUrl(seo.image) : `${SITE_URL}/og.png`);

	// Breadcrumb trail for news posts: Home › News › {post title}.
	const breadcrumbs = $derived(
		ogType === 'article' && page.url.pathname.startsWith('/news/')
			? [
					{ name: 'Home', url: `${SITE_URL}/` },
					{ name: 'News', url: `${SITE_URL}/news` },
					{ name: seo.title ?? '', url: canonical }
				]
			: []
	);

	// SSR sets <html lang> in hooks.server.ts; this keeps it right after client-side navigation.
	$effect(() => {
		document.documentElement.lang = seo.lang ?? 'en';
	});

	const jsonLdBlocks = $derived([
		organizationJsonLd(),
		...(ogType === 'article' ? [articleJsonLd(seo, canonical, ogImage)] : []),
		...(breadcrumbs.length ? [breadcrumbJsonLd(breadcrumbs)] : []),
		...(seo.jsonLd ?? [])
	]);
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon.png" />
	<link rel="icon" type="image/svg+xml" href={Favicon} />
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" type="application/rss+xml" title="{PUBLIC_PRODUCT_NAME} — News and Research" href="{SITE_URL}/news/feed.xml" />
	{#each seo.alternates ?? [] as alt}
		<link rel="alternate" hreflang={alt.hreflang} href={alt.href} />
	{/each}

	<!-- Open Graph -->
	<meta property="og:type" content={ogType} />
	<meta property="og:locale" content={seo.lang === 'de' ? 'de_DE' : 'en_US'} />
	<meta property="og:site_name" content={PUBLIC_PRODUCT_NAME} />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={ogImage} />
	{#if ogType === 'article' && seo.publishedTime}
		<meta property="article:published_time" content={seo.publishedTime} />
	{/if}
	{#if ogType === 'article' && seo.modifiedTime}
		<meta property="article:modified_time" content={seo.modifiedTime} />
	{/if}
	{#if ogType === 'article' && seo.author}
		<meta property="article:author" content={seo.author.path ? absoluteUrl(seo.author.path) : seo.author.name} />
	{/if}

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />

	{#if seo.noindex}
		<meta name="robots" content="noindex" />
	{/if}

	{#each jsonLdBlocks as block}
		{@html jsonLdScriptTag(block)}
	{/each}
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
