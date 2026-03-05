<script lang="ts">
	import Team from '$lib/components/Team.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.title}</title>
	{#if data.description}
		<meta name="description" content={data.description} />
	{/if}
</svelte:head>

<article class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<h1 class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			{data.title}
		</h1>
		{#if data.description}
			<p class="mt-4 text-lg text-stone-500">{data.description}</p>
		{/if}
		<hr class="my-12 border-sand-200" />
		<div class="prose prose-stone max-w-none">
			{@html data.htmlBefore}
		</div>
	</div>
	<Team compact={true} />
	<div class="mx-auto max-w-3xl px-6">
		<div class="prose prose-stone max-w-none">
			{@html data.htmlAfter}
		</div>
	</div>
</article>
