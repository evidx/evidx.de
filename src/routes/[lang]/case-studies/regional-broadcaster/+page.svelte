<script lang="ts">
  import { useTranslations, getLocale } from "$lib/i18n";
  import { MAIL_ADDRESS } from "$lib/i18n/types";

  const t = useTranslations();
  const locale = getLocale();
  const cs = t.caseStudyBroadcaster;
  const shared = t.caseStudyPage;
</script>

<svelte:head>
  <title>{cs.metaTitle}</title>
</svelte:head>

<article class="pt-32 pb-20 md:pt-40">
  <div class="mx-auto max-w-3xl px-6">
    <a
      href="/{locale}/#case-studies"
      class="mb-8 inline-flex items-center gap-2 text-sm text-stone-400 transition-colors hover:text-stone-600"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
      </svg>
      {shared.backToHomepage}
    </a>

    <div class="mb-4 flex flex-wrap gap-2">
      {#each cs.tags as tag}
        <span
          class="rounded-full bg-secondary-50 px-3 py-1 text-xs font-medium text-secondary-500"
          >{tag}</span
        >
      {/each}
    </div>

    <h1
      class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl"
    >
      {cs.title}
    </h1>
    <p class="mt-4 text-lg text-stone-500">{cs.subtitle}</p>

    <hr class="my-12 border-sand-200" />

    <div class="prose prose-stone max-w-none">
      <h2 class="text-xl font-bold text-stone-900">{shared.theChallenge}</h2>
      <p class="mt-3 leading-relaxed text-stone-600">{cs.challenge}</p>

      <h2 class="mt-10 text-xl font-bold text-stone-900">
        {shared.theSolution}
      </h2>
      <p class="mt-3 leading-relaxed text-stone-600">{cs.solution}</p>

      <h2 class="mt-10 text-xl font-bold text-stone-900">
        {shared.keyResults}
      </h2>
      <div class="mt-6 grid gap-4 sm:grid-cols-3">
        {#each cs.results as result}
          <div
            class="rounded-xl border border-sand-200 bg-sand-50 p-6 text-center"
          >
            <div class="text-3xl font-extrabold text-sage-700">
              {result.value}
            </div>
            <p class="mt-1 text-sm text-stone-500">{result.label}</p>
          </div>
        {/each}
      </div>

      <blockquote
        class="mt-10 border-l-2 border-sage-300 pl-6 text-lg italic text-stone-500"
      >
        {cs.quote}
      </blockquote>

      <h2 class="mt-10 text-xl font-bold text-stone-900">{shared.whatsNext}</h2>
      <p class="mt-3 leading-relaxed text-stone-600">{cs.next}</p>
    </div>

    <div class="mt-16 rounded-2xl bg-sage-800 p-8 text-center md:p-12">
      <h3 class="text-xl font-bold text-white">{shared.readyHeadline}</h3>
      <p class="mt-2 text-sage-300">{cs.readyDescription}</p>
      <a
        href="mailto:{MAIL_ADDRESS}"
        class="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-sage-900 transition-colors hover:bg-sage-50"
      >
        {shared.getInTouch}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
</article>
