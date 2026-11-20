<script lang="ts">
  import { PUBLIC_MAIL_ADDRESS, PUBLIC_PRODUCT_NAME } from "$app/env/public";
  import { page } from "$app/state";
  import { useShellTranslations } from "#lib/i18n/index.ts";
  import Logo from "#lib/components/Logo.svelte";

  const t = $derived(useShellTranslations(page.data.seo?.lang));
</script>

<footer class="border-t border-sand-200 bg-sand-100">
  <div class="mx-auto max-w-6xl px-6 py-12">
    <div
      class="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
    >
      <div>
        <a href="/" class="flex items-center" aria-label={PUBLIC_PRODUCT_NAME}>
          <Logo class="h-7 w-auto" />
        </a>
        <p class="mt-2 text-sm text-stone-500">
          {t.footer.tagline}
        </p>
      </div>
      <div class="flex flex-col items-start md:items-end">
        <nav class="flex flex-wrap gap-6 text-sm">
          <a
            href="/about"
            class="text-stone-500 transition-colors hover:text-stone-900"
            >{t.footer.about}</a
          >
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
        <p class="mt-2 text-sm text-accent bg-highlight font-bold">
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
