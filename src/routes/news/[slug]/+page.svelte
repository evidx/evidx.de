<script lang="ts">
	import { useShellTranslations } from '#lib/i18n/index.ts';

	let { data } = $props();
	const t = $derived(useShellTranslations(data.lang));
</script>

<article lang={data.lang ?? 'en'} class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<a
			href="/news"
			class="mb-8 inline-flex items-center gap-2 text-sm text-stone-400 transition-colors hover:text-stone-600"
		>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
			</svg>
			{t.article.backToNews}
		</a>

		{#if data.date || data.author}
			<div class="mb-4 flex flex-wrap items-center gap-3 text-sm text-stone-400">
				{#if data.date}<time>{data.date}</time>{/if}
				{#if data.byline}
					<span>&middot;
						{#if data.byline.path}
							<a href={data.byline.path} rel="author" class="underline decoration-stone-300 underline-offset-2 transition-colors hover:text-stone-600">{data.byline.name}</a>
						{:else}
							{data.byline.name}
						{/if}
					</span>
				{/if}
			</div>
		{/if}

		{#if data.tags}
			<div class="mb-4 flex flex-wrap gap-2">
				{#each data.tags as tag}
					<span class="rounded-full bg-secondary-50 px-3 py-1 text-xs font-medium text-secondary-500">{tag}</span>
				{/each}
			</div>
		{/if}

		<h1 class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			{data.title}
		</h1>
		{#if data.description}
			<p class="mt-4 text-lg text-stone-500">{data.description}</p>
		{/if}

		<hr class="my-12 border-sand-200" />
		<div class="prose prose-stone max-w-none">
			{@html data.html}
		</div>
	</div>
</article>
