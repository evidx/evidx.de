<script lang="ts">
	const caseStudies = [
		{
			slug: 'investigative-newsroom',
			title: 'National investigative newsroom',
			subtitle:
				'How a leading newsroom preserved critical evidence for a political accountability story',
			tags: ['Investigative', 'Political reporting', 'On-premises'],
			quote:
				'"We needed evidence that would hold up — not just for our editors, but for the courts."',
		},
		{
			slug: 'regional-broadcaster',
			title: 'Regional public broadcaster',
			subtitle:
				'Integrating evidence preservation into daily editorial workflows across multiple desks',
			tags: ['Broadcasting', 'Team workflows', 'GDPR-compliant'],
			quote:
				'"evidencedesk changed how our teams think about sourcing online content."',
		},
	];
</script>

<section
	id="case-studies"
	class="border-t border-sand-200 bg-sand-50 py-20 md:py-28">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mb-16 text-center">
			<p
				class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
				Case studies
			</p>
			<h2
				class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
				How newsrooms use evidencedesk
			</h2>
		</div>

		<div class="grid gap-8 md:grid-cols-2">
			{#each caseStudies as study}
				<a
					href="/case-studies/{study.slug}"
					class="group rounded-2xl border border-sand-200 bg-white p-8 transition-all duration-200 hover:border-sage-200 hover:shadow-lg hover:shadow-sage-100">
					<div class="mb-4 flex flex-wrap gap-2">
						{#each study.tags as tag}
							<span
								class="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-stone-500"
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
						Read case study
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
