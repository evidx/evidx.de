<script lang="ts">
	import { useTranslations } from '$lib/i18n';

	const t = useTranslations();
</script>

<section class="border-t border-sand-200 bg-sand-50 py-20 md:py-28">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mx-auto max-w-3xl">
			<div class="mb-12 text-center">
				<p
					class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
					{t.trust.label}
				</p>
				<h2
					class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
					{t.trust.headline}
				</h2>
				<p class="mt-4 text-lg text-stone-500">
					{t.trust.description}
				</p>
			</div>

			<div class="grid gap-6 sm:grid-cols-2">
				<div
					class="rounded-2xl border border-stone-100 p-6 transition-all duration-200 hover:border-sage-200 hover:shadow-md hover:shadow-sage-100/50">
					<div
						class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-sage-50">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#3a3681"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round">
							<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
						</svg>
					</div>
					<h3 class="mb-1 text-sm font-bold text-stone-900">
						{t.trust.cards[0].title}
					</h3>
					<p class="text-sm text-stone-500">
						{t.trust.cards[0].description}
					</p>
				</div>

				<div
					class="rounded-2xl border border-stone-100 p-6 transition-all duration-200 hover:border-sage-200 hover:shadow-md hover:shadow-sage-100/50">
					<div
						class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-sage-50">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#3a3681"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round">
							<rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path
								d="M7 11V7a5 5 0 0 1 10 0v4" />
						</svg>
					</div>
					<h3 class="mb-1 text-sm font-bold text-stone-900">
						{t.trust.cards[1].title}
					</h3>
					<p class="text-sm text-stone-500">
						{t.trust.cards[1].description}
					</p>
				</div>

				<div
					class="rounded-2xl border border-stone-100 p-6 transition-all duration-200 hover:border-sage-200 hover:shadow-md hover:shadow-sage-100/50">
					<div
						class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-sage-50">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#3a3681"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round">
							<rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect
								x="2"
								y="14"
								width="20"
								height="8"
								rx="2"
								ry="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line
								x1="6"
								y1="18"
								x2="6.01"
								y2="18" />
						</svg>
					</div>
					<h3 class="mb-1 text-sm font-bold text-stone-900">
						{t.trust.cards[2].title}
					</h3>
					<p class="text-sm text-stone-500">
						{t.trust.cards[2].description}
					</p>
				</div>

				<div
					class="rounded-2xl border border-stone-100 p-6 transition-all duration-200 hover:border-sage-200 hover:shadow-md hover:shadow-sage-100/50">
					<div
						class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-sage-50">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#3a3681"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round">
							<path
								d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline
								points="14 2 14 8 20 8" /><line
								x1="16"
								y1="13"
								x2="8"
								y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
						</svg>
					</div>
					<h3 class="mb-1 text-sm font-bold text-stone-900">
						{t.trust.cards[3].title}
					</h3>
					<p class="text-sm text-stone-500">
						{t.trust.cards[3].description}
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
