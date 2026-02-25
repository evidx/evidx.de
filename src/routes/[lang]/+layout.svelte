<script lang="ts">
  import { setLocale, translations } from "$lib/i18n";
  import type { Locale } from "$lib/i18n";
  import Header from "$lib/components/Header.svelte";
  import Footer from "$lib/components/Footer.svelte";

  let { data, children } = $props();

  // Locale from server load — derived to keep Svelte happy about reactivity
  const locale = $derived(data.locale as Locale);

  // Provide locale to all descendant components via context
  // svelte-ignore state_referenced_locally
  setLocale(locale);

  const t = $derived(translations[locale]);
</script>

<svelte:head>
  <title>{t.meta.title}</title>
  <meta name="description" content={t.meta.description} />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content={t.meta.title} />
  <meta property="og:description" content={t.meta.description} />
  <meta
    property="og:image"
    content="https://digitalevidencetoolkit.org/og.jpg"
  />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={t.meta.title} />
  <meta name="twitter:description" content={t.meta.description} />
  <meta
    name="twitter:image"
    content="https://digitalevidencetoolkit.org/og.jpg"
  />
</svelte:head>

<div class="flex min-h-screen flex-col">
  <Header />
  <main class="flex-1">
    {@render children()}
  </main>
  <Footer />
</div>
