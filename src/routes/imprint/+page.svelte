<script lang="ts">
  import { PUBLIC_MAIL_ADDRESS, PUBLIC_PRODUCT_NAME } from "$app/env/public";
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();
</script>

<svelte:head>
  <title>{t.imprintPage.title} — {PUBLIC_PRODUCT_NAME}</title>
</svelte:head>

<div class="pt-32 pb-20">
  <div class="mx-auto max-w-2xl px-6">
    <h1
      class="font-display text-3xl font-extrabold tracking-tight text-stone-900"
    >
      {t.imprintPage.title}
    </h1>
    <p class="mt-2 text-sm text-stone-400">{t.imprintPage.subtitle}</p>

    <div class="mt-12 space-y-10 text-sm leading-relaxed text-stone-600">
      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.imprintPage.responsibleLabel}
        </h2>
        <p class="whitespace-pre-line">{t.imprintPage.responsibleContent}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.imprintPage.contactLabel}
        </h2>
        <p>
          Email: <a
            href="mailto:{PUBLIC_MAIL_ADDRESS}"
            class="text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900"
            >{PUBLIC_MAIL_ADDRESS}</a
          >
        </p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.imprintPage.representedByLabel}
        </h2>
        <p>{t.imprintPage.representedByContent}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.imprintPage.vatLabel}
        </h2>
        <p>{t.imprintPage.vatContent}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.imprintPage.contentResponsibleLabel}
        </h2>
        <p class="whitespace-pre-line">
          {t.imprintPage.contentResponsibleContent}
        </p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.imprintPage.disputeLabel}
        </h2>
        <p>
          {t.imprintPage.disputeContent}
          <a
            href="https://ec.europa.eu/consumers/odr"
            target="_blank"
            rel="noopener noreferrer"
            class="text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900"
          >
            ec.europa.eu/consumers/odr
          </a>
        </p>
        <p class="mt-2">{t.imprintPage.disputeNote}</p>
      </section>
    </div>
  </div>
</div>
