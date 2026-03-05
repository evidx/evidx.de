<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	{#if data.meta.description}
		<meta name="description" content={data.meta.description} />
	{/if}
</svelte:head>

<div class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<h1 class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			{data.meta.title}
		</h1>
		{#if data.meta.description}
			<p class="mt-4 text-lg text-stone-500">{data.meta.description}</p>
		{/if}

		<div class="mt-12 space-y-8">
			{#each data.tools as tool}
				<a
					href="/tools/{tool.slug}"
					class="group block rounded-2xl border border-sand-200 bg-white p-6 transition-all hover:border-sage-200 hover:shadow-lg hover:shadow-sage-100"
				>
					<h2 class="text-lg font-bold text-stone-900 transition-colors group-hover:text-sage-700">
						{tool.title}
					</h2>
					{#if tool.description}
						<p class="mt-2 text-sm text-stone-500">{tool.description}</p>
					{/if}
					{#if tool.tags}
						<div class="mt-3 flex flex-wrap gap-2">
							{#each tool.tags as tag}
								<span class="rounded-full bg-secondary-50 px-3 py-1 text-xs font-medium text-secondary-500">{tag}</span>
							{/each}
						</div>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</div>
