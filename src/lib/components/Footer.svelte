<script lang="ts">
  import { useTranslations, getLocale } from "$lib/i18n";
  import { MAIL_ADDRESS, PRODUCT_NAME } from "$lib/i18n/types";

  const t = useTranslations();
  const locale = getLocale();
</script>

<footer class="border-t border-sand-200 bg-sand-100">
  <div class="mx-auto max-w-6xl px-6 py-12">
    <div
      class="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
    >
      <div>
        <a href="/{locale}/" class="flex items-center gap-2">
          <div
            class="flex h-7 w-7 items-center justify-center rounded-md bg-sage-500"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <span
            class="font-heading text-sm font-semibold tracking-tight text-stone-900"
            >{PRODUCT_NAME}</span
          >
        </a>
        <p class="mt-2 text-sm text-stone-500">
          {t.footer.tagline}
        </p>
      </div>

      <nav class="flex flex-wrap gap-6 text-sm">
        <a
          href="/{locale}/imprint"
          class="text-stone-500 transition-colors hover:text-stone-900"
          >{t.footer.imprint}</a
        >
        <a
          href="/{locale}/privacy"
          class="text-stone-500 transition-colors hover:text-stone-900"
          >{t.footer.privacy}</a
        >
        <a
          href="mailto:{MAIL_ADDRESS}"
          class="text-stone-500 transition-colors hover:text-stone-900"
          >{t.footer.contact}</a
        >
      </nav>
    </div>

    <div class="mt-8 border-t border-stone-100 pt-6">
      <p class="mb-2 text-xs text-stone-400">
        {locale === "de" ? "Gefördert durch das" : "Funded by"} <a href="https://www.miz-babelsberg.de" target="_blank" rel="noopener noreferrer" class="underline hover:text-stone-600">MIZ-Babelsberg</a>
      </p>
      <p class="text-xs text-stone-400">
        &copy; {new Date().getFullYear()}
        {PRODUCT_NAME}. {t.footer.allRightsReserved}
      </p>
    </div>
  </div>
</footer>
