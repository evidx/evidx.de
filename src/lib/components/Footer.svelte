<script lang="ts">
  import { PUBLIC_MAIL_ADDRESS, PUBLIC_PRODUCT_NAME } from "$env/static/public";
  import { useTranslations } from "$lib/i18n";

  const t = useTranslations();
</script>

<footer class="border-t border-sand-200 bg-sand-100">
  <div class="mx-auto max-w-6xl px-6 py-12">
    <div
      class="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
    >
      <div>
        <a href="/" class="flex items-center gap-2">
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
            >{PUBLIC_PRODUCT_NAME}</span
          >
        </a>
        <p class="mt-2 text-sm text-stone-500">
          {t.footer.tagline}
        </p>
      </div>
      <div class="flex flex-col items-start md:items-end">
        <nav class="flex flex-wrap gap-6 text-sm">
          <a
            href="/imprint"
            class="text-stone-500 transition-colors hover:text-stone-900"
            >{t.footer.imprint}</a
          >
          <a
            href="/privacy"
            class="text-stone-500 transition-colors hover:text-stone-900"
            >{t.footer.privacy}</a
          >
          <a
            href="mailto:{PUBLIC_MAIL_ADDRESS}"
            class="text-stone-500 transition-colors hover:text-stone-900"
            >{t.footer.contact}</a
          >
        </nav>
        <p class="mt-2 text-sm text-stone-500 font-bold">
          {t.footer.madeInGermany}
        </p>
      </div>
    </div>

    <div class="mt-8 border-t border-stone-100 pt-6">
      <p class="text-xs text-stone-400">
        &copy; {new Date().getFullYear()}
        {PUBLIC_PRODUCT_NAME}. {t.footer.allRightsReserved}
      </p>
    </div>
  </div>
</footer>
