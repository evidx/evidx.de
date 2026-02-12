<script lang="ts">
	import '../app.css';
	import Favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={Favicon} />
</svelte:head>

{@render children()}
