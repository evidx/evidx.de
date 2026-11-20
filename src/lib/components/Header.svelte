<script lang="ts">
  import { PUBLIC_PRODUCT_NAME } from "$app/env/public";
  import { page } from "$app/state";
  import { useShellTranslations } from "#lib/i18n/index.ts";
  import Logo from "#lib/components/Logo.svelte";

  const t = $derived(useShellTranslations(page.data.seo?.lang));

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
</script>

<header
  class="fixed top-0 right-0 left-0 z-50 bg-sand-50 transition-all duration-300 {scrolled
    ? 'shadow-sm'
    : ''}"
>
  <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
    <a href="/" class="flex items-center" aria-label={PUBLIC_PRODUCT_NAME}>
      <Logo class="h-9 w-auto" />
    </a>

    <nav class="hidden items-center gap-8 md:flex">
      <a
        href="/#how-it-works"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.howItWorks}</a
      >
      <!-- <a
        href="/#features"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.features}</a
      > -->
      <a
        href="/news"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.news}</a
      >
      <a
        href="/about"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.about}</a
      >
      <a
        href="/#partners"
        class="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
        >{t.header.partners}</a
      >
      <a
        href="/contact"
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
          href="/#how-it-works"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.howItWorks}</a
        >
        <!-- <a
          href="/#features"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.features}</a
        > -->
        <a
          href="/news"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.news}</a
        >
        <a
          href="/about"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.about}</a
        >
        <a
          href="/#partners"
          class="text-sm font-medium text-stone-600"
          onclick={() => (mobileMenuOpen = false)}>{t.header.partners}</a
        >
        <a
          href="/contact"
          class="inline-block rounded-full bg-sage-500 px-5 py-2 text-center text-sm font-medium text-white"
          onclick={() => (mobileMenuOpen = false)}
        >
          {t.header.talkToUs}
        </a>
      </nav>
    </div>
  {/if}
</header>
