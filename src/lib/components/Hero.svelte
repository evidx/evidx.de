<script lang="ts">
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();

  // Keep copy intact, but give the key word the signature highlighter.
  const headlineSecond = t.hero.headlinePost.replace(
    t.hero.evidence,
    `<span class="mark mark--teal">${t.hero.evidence}</span>`,
  );
</script>

<section
  class="relative overflow-hidden bg-[#f2f1ef] pt-32 pb-20 md:pt-44 md:pb-32"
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
        <p class="mt-8 max-w-lg text-lg leading-relaxed text-stone-900">
          {t.hero.description}
        </p>
        <p
          class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-600"
        >
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-sage-500"
          ></span>
          {t.hero.proofNote}
        </p>
        <div class="mt-8 flex flex-col gap-4 md:flex-row md:flex-wrap">
          <a
            href="https://cal.com/basilesimon/lets-talk"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sage-600 md:w-auto"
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
            class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-stone-200 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50 md:w-auto"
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
          <div class="relative w-full max-w-lg">
            <!-- <img
              src="/images/evidx-dashboard.png"
              alt={t.hero.screenshotAlt}
              width="1800"
              height="1173"
              class="w-full"
            /> -->
            <video
              src="/hero.mp4"
              autoplay
              loop
              muted
              playsinline
              preload="auto"
              class="w-[calc(100%+12px)] max-w-none -m-[6px]"
              style="
                -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%), linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
                -webkit-mask-composite: source-in;
                mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%), linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
                mask-composite: intersect;
              "
            ></video>
          </div>
        {/if}
      </div>
    </div>
  </div>
</section>
