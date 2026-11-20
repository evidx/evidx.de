<script lang="ts">
	import { PUBLIC_MAIL_ADDRESS } from '$app/env/public';
	import { useTranslations } from '#lib/i18n/index.ts';

	const t = useTranslations();
</script>

<div class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<p class="text-xs font-semibold tracking-widest text-stone-400 uppercase">{t.contactPage.title}</p>
		<h1 class="mt-3 font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			{t.closingCta.headline}
		</h1>
		<p class="mt-4 text-lg text-stone-500">{t.closingCta.description}</p>

		<div class="mt-10">
			<a
				href="mailto:{PUBLIC_MAIL_ADDRESS}"
				class="inline-flex items-center gap-2 rounded-full bg-sage-500 px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-sage-600"
			>
				{t.hero.ctaPrimary}
			</a>
			<p class="mt-3 text-sm text-stone-400">{t.hero.ctaNote}</p>
		</div>

		<hr class="my-12 border-sand-200" />

		<dl class="grid gap-8 text-sm leading-relaxed text-stone-600 sm:grid-cols-3">
			<div>
				<dt class="mb-2 text-xs font-bold tracking-widest text-stone-400 uppercase">{t.contactPage.emailLabel}</dt>
				<dd>
					<a href="mailto:{PUBLIC_MAIL_ADDRESS}" class="text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900">
						{PUBLIC_MAIL_ADDRESS}
					</a>
				</dd>
			</div>
			<div>
				<dt class="mb-2 text-xs font-bold tracking-widest text-stone-400 uppercase">{t.contactPage.addressLabel}</dt>
				<dd class="whitespace-pre-line">{t.contactPage.address}</dd>
			</div>
			<div>
				<dt class="mb-2 text-xs font-bold tracking-widest text-stone-400 uppercase">{t.contactPage.elsewhereLabel}</dt>
				<dd>
					<a href="https://www.linkedin.com/company/evidx" rel="me noopener" class="text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900">
						LinkedIn
					</a>
				</dd>
			</div>
		</dl>
	</div>
</div>
