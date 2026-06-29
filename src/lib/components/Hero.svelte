<script lang="ts">
  import { fly } from "svelte/transition";

  import { useTranslations } from "$lib/i18n";

  const t = useTranslations();

  // Keep copy intact, but give the key word the signature highlighter.
  const headlineSecond = t.hero.headlinePost.replace(
    t.hero.evidence,
    `<span class="mark">${t.hero.evidence}</span>`,
  );
</script>

<section
  class="relative overflow-hidden bg-sand-50 pt-32 pb-20 md:pt-44 md:pb-32"
>
  <div class="mx-auto max-w-6xl px-6">
    <div class="grid items-center gap-12 md:grid-cols-2">
      <div>
        <p
          class="mb-4 text-sm font-medium tracking-wide text-stone-500 uppercase"
        >
          {t.hero.tagline}
        </p>
        <h1
          class="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-stone-950 md:text-6xl"
        >
          {t.hero.headlinePre}
          <span class="block">{@html headlineSecond}</span>
        </h1>
        <p class="mt-8 max-w-lg text-lg leading-relaxed text-stone-500">
          {t.hero.description}
        </p>
        <p
          class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-600"
        >
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-sage-500"></span>
          {t.hero.proofNote}
        </p>
        <div class="mt-8 flex flex-wrap gap-4">
          <a
            href="https://app.cal.com/basilesimon/30min"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-sage-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sage-600"
          >
            {t.hero.ctaPrimary}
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
          <a
            href="#how-it-works"
            class="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
        <p class="mt-4 text-xs text-stone-500">
          {t.hero.ctaNote}
        </p>
      </div>

      <!-- Desktop app screenshot -->
      <div class="flex items-center justify-center">
        {#if true}
          <div
            class="relative w-full max-w-lg"
            in:fly={{ y: 200, duration: 3000 }}
          >
            <div class="overflow-hidden rounded-xl shadow-[0_35px_60px_-15px] shadow-stone-200/50">
              <video
                src="/demo2.mp4"
                autoplay
                loop
                muted
                playsinline
                preload="auto"
                class="w-[calc(100%+12px)] max-w-none -m-[6px]"
              ></video>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</section>
