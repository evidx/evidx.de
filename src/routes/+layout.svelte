<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<title>evidencedesk — Preserve web evidence, cryptographically signed</title>
	<meta
		name="description"
		content="Capture, sign, and preserve web content as tamper-evident archives. Built for investigative journalists and newsrooms." />
	<link rel="icon" href={Favicon} />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
