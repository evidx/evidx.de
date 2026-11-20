<script lang="ts">
	import { PUBLIC_PRODUCT_NAME } from '$app/env/public';

	let { data } = $props();
	const member = $derived(data.member);
</script>

<article class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<a
			href="/about"
			class="mb-8 inline-flex items-center gap-2 text-sm text-stone-400 transition-colors hover:text-stone-600"
		>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
			</svg>
			About {PUBLIC_PRODUCT_NAME}
		</a>

		<div class="flex flex-col gap-8 sm:flex-row sm:items-start">
			<img
				src={member.photo}
				alt={member.name}
				class="aspect-square w-40 shrink-0 rounded-2xl object-cover"
			/>
			<div>
				<h1 class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
					{member.name}
				</h1>
				<p class="mt-2 text-sm font-medium text-moss-500">Co-founder, {PUBLIC_PRODUCT_NAME}</p>
				<p class="mt-4 text-lg text-stone-500">{member.bio}</p>
				{#if member.sameAs.length}
					<ul class="mt-4 flex flex-wrap gap-4 text-sm">
						{#each member.sameAs as href}
							<li>
								<a {href} rel="me noopener" class="font-medium text-sage-700 underline underline-offset-2 hover:text-sage-900">
									{new URL(href).hostname.replace(/^www\./, '')}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		</div>

		{#if data.posts.length}
			<hr class="my-12 border-sand-200" />
			<h2 class="text-xs font-semibold tracking-widest text-stone-400 uppercase">
				Articles by {member.name}
			</h2>
			<div class="mt-4 divide-y divide-stone-100">
				{#each data.posts as post}
					<a href="/news/{post.slug}" class="group block py-6">
						{#if post.date}<time class="text-xs text-stone-400">{post.date}</time>{/if}
						<h3 class="mt-1 text-lg font-bold text-stone-900 transition-colors group-hover:text-sage-700">
							{post.title}
						</h3>
						{#if post.description}
							<p class="mt-2 text-sm text-stone-500">{post.description}</p>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</article>
