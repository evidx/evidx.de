<script lang="ts">
  import { useTranslations, getLocale, locales } from "$lib/i18n";
  import type { Locale } from "$lib/i18n";
  import { page } from "$app/state";
  import { PRODUCT_NAME } from "$lib/i18n/types";

  const t = useTranslations();
  const locale = getLocale();

  let scrolled = $state(false);
  let mobileMenuOpen = $state(false);

  $effect(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 20;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  });

  function toggleMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  /** Build the same path in another locale. */
  function switchLocalePath(target: Locale): string {
    const path = page.url.pathname;
    // Replace /en/ or /de/ prefix with target locale
    const stripped = path.replace(/^\/(en|de)/, "");
    return `/${target}${stripped || "/"}`;
  }

  const otherLocale: Locale = locale === "en" ? "de" : "en";
</script>

<header
  class="fixed top-0 right-0 left-0 z-50 transition-all duration-300 {scrolled
    ? 'bg-sand-50 shadow-sm'
    : 'bg-transparent'}"
>
  <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
    <a href="/{locale}/" class="flex items-center gap-2">
      <div
        class="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-500"
      >
        <svg
          width="18"
          height="18"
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
        class="font-heading text-xl font-medium tracking-normal text-stone-900"
        >{PRODUCT_NAME}</span
      >
    </a>

    <nav class="hidden items-center gap-8 md:flex">
      <a
        href="#how-it-works"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.howItWorks}</a
      >
      <a
        href="#features"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.features}</a
      >
      <a
        href="#partners"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.partners}</a
      >
      <!-- hide language switch for now -->
      <!-- <a
				href={switchLocalePath(otherLocale)}
				class="text-sm font-medium uppercase text-stone-400 transition-colors hover:text-stone-900"
				>{otherLocale}</a> -->
      <a
        href="#contact"
        class="rounded-full bg-sage-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-600"
      >
        {t.header.talkToUs}
      </a>
    </nav>

    <button
      onclick={toggleMenu}
      class="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-stone-100 md:hidden"
      aria-label="Toggle menu"
    >
      {#if mobileMenuOpen}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M18 6 6 18" /><path d="m6 6 12 12" />
        </svg>
      {:else}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M3 12h18" /><path d="M3 6h18" /><path d="M3 18h18" />
        </svg>
      {/if}
    </button>
  </div>

  {#if mobileMenuOpen}
    <div class="border-t border-stone-100 bg-white px-6 py-4 md:hidden">
      <nav class="flex flex-col gap-4">
        <a
          href="#how-it-works"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.howItWorks}</a
        >
        <a
          href="#features"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.features}</a
        >
        <a
          href="#partners"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.partners}</a
        >
        <a
          href={switchLocalePath(otherLocale)}
          class="text-sm font-medium uppercase text-stone-400"
          onclick={() => (mobileMenuOpen = false)}>{otherLocale}</a
        >
        <a
          href="#contact"
          class="inline-block rounded-full bg-sage-500 px-5 py-2 text-center text-sm font-medium text-white"
          onclick={() => (mobileMenuOpen = false)}
        >
          {t.header.talkToUs}
        </a>
      </nav>
    </div>
  {/if}
</header>
