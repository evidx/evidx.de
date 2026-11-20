<script lang="ts">
	import { partners } from '#lib/partners.ts';
	import { useTranslations } from '#lib/i18n/index.ts';

	const t = useTranslations();
</script>

<div class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<h1 class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			{t.partnersPage.title}
		</h1>
		<p class="mt-4 text-lg text-stone-500">{t.partnersPage.intro}</p>

		<div class="mt-12 divide-y divide-sand-200 border-t border-sand-200">
			{#each partners as partner}
				<section class="flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:gap-10">
					<a href={partner.url} target="_blank" rel="noopener noreferrer" class="shrink-0">
						<img src={partner.logo} alt={partner.name} class="h-16 w-40 object-contain object-left" />
					</a>
					<div>
						<h2 class="text-lg font-bold text-stone-900">{partner.name}</h2>
						<p class="mt-2 text-sm leading-relaxed text-stone-600">{partner.description}</p>
						<a
							href={partner.url}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-3 inline-block text-sm font-medium text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900"
						>
							{new URL(partner.url).hostname.replace(/^www\./, '')}
						</a>
					</div>
				</section>
			{/each}
		</div>
	</div>
</div>
