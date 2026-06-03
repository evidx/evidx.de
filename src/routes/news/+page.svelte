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

		<div class="mt-12 divide-y divide-stone-100">
			{#each data.posts as post}
				<a
					href="/news/{post.slug}"
					class="group block py-6 transition-colors hover:text-sage-700"
				>
					{#if post.date || post.author}
						<div class="flex gap-2 text-xs text-stone-400">
							{#if post.author}<span>{post.author}</span>{/if}
							{#if post.date && post.author}<span>·</span>{/if}
							{#if post.date}<time>{post.date}</time>{/if}
						</div>
					{/if}
					<h2 class="mt-1 text-lg font-bold text-stone-900 transition-colors group-hover:text-sage-700">
						{post.title}
					</h2>
					{#if post.description}
						<p class="mt-2 text-sm text-stone-500">{post.description}</p>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</div>
