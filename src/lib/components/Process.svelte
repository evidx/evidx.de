<script lang="ts">
	import { useTranslations } from '#lib/i18n/index.ts';

	const t = useTranslations();
</script>

<section class="border-t border-sand-200 bg-blush-50 py-20 md:py-28">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mb-16 text-center">
			<p
				class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
				{t.process.label}
			</p>
			<h2
				class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
				{t.process.headline}
			</h2>
			<p class="mt-4 text-lg text-stone-500">
				{t.process.description}
			</p>
		</div>

		<div class="grid gap-8 md:grid-cols-3">
			{#each t.process.steps as step}
				<div class="relative rounded-2xl border border-blush-200 bg-white p-8">
					<div class="mb-4 text-5xl font-extrabold text-blush-200">
						{step.number}
					</div>
					<h3 class="mb-2 text-lg font-bold text-stone-900">{step.title}</h3>
					<p class="text-sm leading-relaxed text-stone-500">
						{step.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
