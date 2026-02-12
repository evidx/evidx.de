<script lang="ts">
	import { useTranslations, getLocale } from '$lib/i18n';

	const t = useTranslations();
	const locale = getLocale();
</script>

<section
	id="case-studies"
	class="border-t border-sand-200 bg-sand-50 py-20 md:py-28">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mb-16 text-center">
			<p
				class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
				{t.caseStudies.label}
			</p>
			<h2
				class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
				{t.caseStudies.headline}
			</h2>
		</div>

		<div class="grid gap-8 md:grid-cols-2">
			{#each t.caseStudies.studies as study}
				<a
					href="/{locale}/case-studies/{study.slug}"
					class="group rounded-2xl border border-sand-200 bg-white p-8 transition-all duration-200 hover:border-sage-200 hover:shadow-lg hover:shadow-sage-100">
					<div class="mb-4 flex flex-wrap gap-2">
						{#each study.tags as tag}
							<span
								class="rounded-full bg-secondary-50 px-3 py-1 text-xs font-medium text-secondary-500"
								>{tag}</span>
						{/each}
					</div>
					<h3
						class="mb-2 text-lg font-bold text-stone-900 transition-colors group-hover:text-sage-700">
						{study.title}
					</h3>
					<p class="mb-6 text-sm leading-relaxed text-stone-500">
						{study.subtitle}
					</p>
					<blockquote
						class="border-l-2 border-sage-200 pl-4 text-sm italic text-stone-400">
						{study.quote}
					</blockquote>
					<div
						class="mt-6 flex items-center gap-2 text-sm font-semibold text-sage-700 opacity-0 transition-opacity group-hover:opacity-100">
						{t.caseStudies.readCaseStudy}
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round">
							<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
						</svg>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>
