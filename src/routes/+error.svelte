<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<p class="text-sm font-semibold tracking-widest text-stone-400 uppercase">
			Error {page.status}
		</p>
		<h1 class="mt-3 font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			{page.status === 404 ? 'This page could not be found' : 'Something went wrong'}
		</h1>
		<p class="mt-4 text-lg text-stone-500">
			{page.status === 404
				? 'The page you are looking for may have been moved or no longer exists.'
				: (page.error?.message ?? 'An unexpected error occurred.')}
		</p>

		<div class="mt-10 flex flex-wrap gap-4">
			<a
				href="/"
				class="inline-flex items-center justify-center rounded-full bg-sage-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sage-600"
			>
				Back to home
			</a>
			<a
				href="/news"
				class="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50"
			>
				Read the news
			</a>
		</div>
	</div>
</div>
