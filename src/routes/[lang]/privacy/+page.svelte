<script lang="ts">
  import { useTranslations } from "$lib/i18n";
  import { PRODUCT_NAME } from "$lib/i18n/types";

  const t = useTranslations();
</script>

<svelte:head>
  <title>{t.privacyPage.title} — {PRODUCT_NAME}</title>
</svelte:head>

<div class="pt-32 pb-20">
  <div class="mx-auto max-w-2xl px-6">
    <h1
      class="font-display text-3xl font-extrabold tracking-tight text-stone-900"
    >
      {t.privacyPage.title}
    </h1>
    <p class="mt-2 text-sm text-stone-400">{t.privacyPage.subtitle}</p>

    <div class="mt-12 space-y-10 text-sm leading-relaxed text-stone-600">
      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.privacyPage.overviewTitle}
        </h2>
        <p>{t.privacyPage.overviewContent}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.privacyPage.responsibleTitle}
        </h2>
        <p>{t.privacyPage.responsibleIntro}</p>
        <p class="mt-2 whitespace-pre-line">
          {t.privacyPage.responsibleContent}
        </p>
        <p class="mt-2">
          Email: <a
            href="mailto:hello@evidencedesk.app"
            class="text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900"
            >hello@evidencedesk.app</a
          >
        </p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.privacyPage.dataCollectionTitle}
        </h2>

        <h3 class="mt-4 mb-2 font-semibold text-stone-800">
          {t.privacyPage.serverLogsTitle}
        </h3>
        <p>{t.privacyPage.serverLogsIntro}</p>
        <ul class="mt-2 list-inside list-disc space-y-1 text-stone-500">
          {#each t.privacyPage.serverLogsList as item}
            <li>{item}</li>
          {/each}
        </ul>
        <p class="mt-2">{t.privacyPage.serverLogsNote}</p>

        <h3 class="mt-6 mb-2 font-semibold text-stone-800">
          {t.privacyPage.cookiesTitle}
        </h3>
        <p>{t.privacyPage.cookiesContent}</p>

        <h3 class="mt-6 mb-2 font-semibold text-stone-800">
          {t.privacyPage.emailContactTitle}
        </h3>
        <p>{t.privacyPage.emailContactContent}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.privacyPage.hostingTitle}
        </h2>
        <p>{t.privacyPage.hostingContent}</p>
        <p class="mt-2">{t.privacyPage.hostingNote}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.privacyPage.rightsTitle}
        </h2>
        <p>{t.privacyPage.rightsIntro}</p>
        <ul class="mt-2 list-inside list-disc space-y-1 text-stone-500">
          {#each t.privacyPage.rightsList as item}
            <li>{item}</li>
          {/each}
        </ul>
        <p class="mt-2">{t.privacyPage.rightsNote}</p>
      </section>

      <section>
        <h2
          class="mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase"
        >
          {t.privacyPage.thirdPartyTitle}
        </h2>

        <h3 class="mt-4 mb-2 font-semibold text-stone-800">
          {t.privacyPage.googleFontsTitle}
        </h3>
        <p>
          {t.privacyPage.googleFontsContent}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            class="text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900"
          >
            policies.google.com/privacy
          </a>
        </p>
      </section>

      <section>
        <p class="text-xs text-stone-400">{t.privacyPage.lastUpdated}</p>
      </section>
    </div>
  </div>
</div>
