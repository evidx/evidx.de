<script lang="ts">
	import { partners } from '#lib/partners.ts';
	import { useTranslations } from '#lib/i18n/index.ts';

	const t = useTranslations();
</script>

<section id="partners" class="border-t border-sand-200 bg-sand-50 py-16">
	<div class="mx-auto max-w-6xl px-6">
		<p
			class="mb-8 text-center text-xs font-medium tracking-widest text-stone-400 uppercase">
			{t.partners.supportedBy}
		</p>
		<div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-8 md:gap-x-16">
			{#each partners as partner, i}
				<a
					href={partner.url}
					target="_blank"
					rel="noopener noreferrer"
					class="{i === 0 ? 'opacity-70' : 'opacity-30'} grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0">
					<img
						src={partner.logo}
						alt={partner.name}
						class="h-12 w-auto object-contain md:h-20" />
				</a>
			{/each}
		</div>
	</div>
</section>
