<script lang="ts">
	import { useTranslations } from '$lib/i18n';

	const t = useTranslations();
</script>

<section
	id="how-it-works"
	class="border-t border-sand-200 bg-sand-50 py-20 md:py-28">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mb-16 text-center">
			<p
				class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
				{t.howItWorks.label}
			</p>
			<h2
				class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
				{t.howItWorks.headline}
			</h2>
		</div>

		<div class="grid gap-8 md:grid-cols-3">
			<!-- Capture -->
			<div
				class="group relative rounded-2xl border border-stone-100 bg-sand-50 p-8 transition-all hover:border-stone-200 hover:bg-sand-100">
				<div class="mb-6 flex items-center gap-3">
					<div
						class="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-sm font-bold text-white">
						1
					</div>
					<div class="h-px flex-1 bg-stone-200"></div>
				</div>
				<h3 class="mb-3 text-lg font-bold text-stone-900">
					{t.howItWorks.captureTitle}
				</h3>
				<p class="text-sm leading-relaxed text-stone-500">
					{t.howItWorks.captureDesc}
				</p>
				<div class="mt-6 rounded-xl border border-stone-100 bg-white p-4">
					<div class="flex items-center gap-3">
						<div class="flex gap-1.5">
							<div class="h-2.5 w-2.5 rounded-full bg-stone-200"></div>
							<div class="h-2.5 w-2.5 rounded-full bg-stone-200"></div>
							<div class="h-2.5 w-2.5 rounded-full bg-stone-200"></div>
						</div>
						<div class="h-5 flex-1 rounded bg-stone-50"></div>
					</div>
					<div class="mt-3 flex items-center justify-center py-6">
						<div
							class="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 transition-colors group-hover:bg-sage-200">
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#454e38"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round">
								<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline
									points="7 10 12 15 17 10" /><line
									x1="12"
									y1="15"
									x2="12"
									y2="3" />
							</svg>
						</div>
					</div>
				</div>
			</div>

			<!-- Verify -->
			<div
				class="group relative rounded-2xl border border-stone-100 bg-sand-50 p-8 transition-all hover:border-stone-200 hover:bg-sand-100">
				<div class="mb-6 flex items-center gap-3">
					<div
						class="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-sm font-bold text-white">
						2
					</div>
					<div class="h-px flex-1 bg-stone-200"></div>
				</div>
				<h3 class="mb-3 text-lg font-bold text-stone-900">
					{t.howItWorks.verifyTitle}
				</h3>
				<p class="text-sm leading-relaxed text-stone-500">
					{t.howItWorks.verifyDesc}
				</p>
				<div class="mt-6 rounded-xl border border-stone-100 bg-white p-4">
					<div class="space-y-2 py-4">
						<div class="flex items-center gap-2">
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#454e38"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round">
								<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
									points="22 4 12 14.01 9 11.01" />
							</svg>
							<span class="text-xs text-stone-500"
								>{t.howItWorks.c2paValid}</span>
						</div>
						<div class="flex items-center gap-2">
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#454e38"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round">
								<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
									points="22 4 12 14.01 9 11.01" />
							</svg>
							<span class="text-xs text-stone-500"
								>{t.howItWorks.timestampVerified}</span>
						</div>
						<div class="flex items-center gap-2">
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#454e38"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round">
								<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
									points="22 4 12 14.01 9 11.01" />
							</svg>
							<span class="text-xs text-stone-500"
								>Chain of custody intact</span>
						</div>
						<div class="flex items-center gap-2">
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#454e38"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round">
								<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
									points="22 4 12 14.01 9 11.01" />
							</svg>
							<span class="text-xs text-stone-500"
								>{t.howItWorks.contentUnmodified}</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Share -->
			<div
				class="group relative rounded-2xl border border-stone-100 bg-sand-50 p-8 transition-all hover:border-stone-200 hover:bg-sand-100">
				<div class="mb-6 flex items-center gap-3">
					<div
						class="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-sm font-bold text-white">
						3
					</div>
					<div class="h-px flex-1 bg-stone-200"></div>
				</div>
				<h3 class="mb-3 text-lg font-bold text-stone-900">
					{t.howItWorks.shareTitle}
				</h3>
				<p class="text-sm leading-relaxed text-stone-500">
					{t.howItWorks.shareDesc}
				</p>
				<div class="mt-6 rounded-xl border border-stone-100 bg-white p-4">
					<div class="flex items-center justify-center py-4">
						<div class="flex -space-x-2">
							<div
								class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blush-100 text-xs font-semibold text-blush-400">
								J
							</div>
							<div
								class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sage-100 text-xs font-semibold text-sage-700">
								E
							</div>
							<div
								class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-secondary-100 text-xs font-semibold text-secondary-500">
								L
							</div>
						</div>
					</div>
					<div class="mt-2 flex items-center justify-center gap-2">
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#454e38"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round">
							<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path
								d="m9 12 2 2 4-4" />
						</svg>
						<span class="text-xs font-medium text-sage-700"
							>{t.howItWorks.verifiableByAnyone}</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
