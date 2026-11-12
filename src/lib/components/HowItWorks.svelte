<script lang="ts">
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();

  // Trust-strip icons rotate through the brand palette (gold · clay · sage · ink)
  const trustAccents = [
    { box: "bg-gold/30", icon: "#8a6d00" },
    { box: "bg-clay-100", icon: "#b4471a" },
    { box: "bg-moss-100", icon: "#55776a" },
    { box: "bg-stone-100", icon: "#333333" },
  ];
</script>

<section
  id="how-it-works"
  class="border-t border-sand-200 bg-sand-100 py-20 md:py-28"
>
  <div class="mx-auto max-w-6xl px-6">
    <div class="mb-16 max-w-2xl">
      <p
        class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase"
      >
        {t.howItWorks.label}
      </p>
      <h2
        class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl"
      >
        {t.howItWorks.headline}
      </h2>
      <p class="mt-4 text-lg text-stone-500">
        {t.howItWorks.subhead}
      </p>
    </div>

    <div class="space-y-16 md:space-y-24">
      <!-- Capture -->
      <div class="group grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <h3 class="text-2xl font-bold text-stone-900">
            {t.howItWorks.captureTitle}
          </h3>
          <p class="mt-4 text-base leading-relaxed text-stone-500">
            {t.howItWorks.captureDesc}
          </p>
        </div>
        <!-- Illustration: a browser with a "New capture" action -->
        <div
          class="rounded-2xl border border-stone-100 bg-sand-100 p-6 md:p-10"
        >
          <div
            class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm"
          >
            <div
              class="flex items-center gap-1.5 border-b border-stone-100 bg-sand-100 px-3 py-2.5"
            >
              <div class="h-2.5 w-2.5 rounded-full bg-stone-300"></div>
              <div class="h-2.5 w-2.5 rounded-full bg-stone-300"></div>
              <div class="h-2.5 w-2.5 rounded-full bg-stone-300"></div>
              <div class="ml-2 h-4 flex-1 rounded bg-stone-100"></div>
            </div>
            <div class="space-y-2.5 p-5">
              <div class="h-2.5 w-1/2 rounded bg-stone-100"></div>
              <div class="h-2.5 w-full rounded bg-stone-100"></div>
              <div class="h-2.5 w-5/6 rounded bg-stone-100"></div>
              <div class="pt-3">
                <span
                  class="inline-flex items-center gap-2 rounded-md bg-highlight px-3 py-1.5 text-sm font-semibold text-stone-950 transition-transform group-hover:-translate-y-0.5"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a0a0a"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
                    /><circle cx="12" cy="13" r="3" />
                  </svg>
                  New capture
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Organise & collaborate -->
      <div class="group grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div class="md:order-2">
          <h3 class="text-2xl font-bold text-stone-900">
            {t.howItWorks.verifyTitle}
          </h3>
          <p class="mt-4 text-base leading-relaxed text-stone-500">
            {t.howItWorks.verifyDesc}
          </p>
        </div>
        <!-- Illustration: a pinned highlight linked to numbered comment cards -->
        <div
          class="rounded-2xl border border-stone-100 bg-sand-100 p-6 md:order-1 md:p-10"
        >
          <div
            class="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
          >
            <div class="flex gap-3">
              <!-- captured page with a pinned highlight -->
              <div
                class="flex-1 space-y-2.5 rounded-lg border border-stone-200 p-3"
              >
                <div class="h-2.5 w-3/4 rounded bg-stone-100"></div>
                <div class="relative">
                  <div class="h-3.5 w-full rounded bg-highlight"></div>
                  <span
                    class="absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full bg-clay-400 text-[9px] font-bold text-white shadow-sm"
                  >
                    1
                  </span>
                </div>
                <div class="h-2.5 w-5/6 rounded bg-stone-100"></div>
                <div class="h-2.5 w-2/3 rounded bg-stone-100"></div>
              </div>
              <!-- numbered comment cards -->
              <div class="w-2/5 space-y-3">
                {#each [1, 2] as n}
                  <div
                    class="relative rounded-lg border border-stone-200 bg-sand-50 p-2.5"
                  >
                    <span
                      class="absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full bg-clay-400 text-[9px] font-bold text-white shadow-sm"
                    >
                      {n}
                    </span>
                    <div class="flex items-center gap-1.5">
                      <div class="h-3.5 w-3.5 rounded-full bg-stone-300"></div>
                      <div class="h-1.5 w-1/2 rounded bg-stone-200"></div>
                    </div>
                    <div class="mt-2 h-1.5 w-3/4 rounded bg-stone-100"></div>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Publish & embed -->
      <div class="group grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <h3 class="text-2xl font-bold text-stone-900">
            {t.howItWorks.shareTitle}
          </h3>
          <p class="mt-4 text-base leading-relaxed text-stone-500">
            {t.howItWorks.shareDesc}
          </p>
        </div>
        <!-- Illustration: a capture embedded inside a published article -->
        <div
          class="rounded-2xl border border-stone-100 bg-sand-100 p-6 md:p-10"
        >
          <div
            class="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
          >
            <!-- article headline + intro paragraph -->
            <div class="h-3 w-1/2 rounded bg-stone-300"></div>
            <div class="mt-3 space-y-2">
              <div class="h-2 w-full rounded bg-stone-100"></div>
              <div class="h-2 w-11/12 rounded bg-stone-100"></div>
            </div>
            <!-- the embedded capture -->
            <figure
              class="my-3.5 overflow-hidden rounded-lg border border-stone-200"
            >
              <div class="flex items-center gap-1 bg-sand-100 px-2.5 py-2">
                <div class="h-2 w-2 rounded-full bg-stone-300"></div>
                <div class="h-2 w-2 rounded-full bg-stone-300"></div>
                <div class="ml-1 h-2.5 flex-1 rounded bg-stone-100"></div>
              </div>
              <div class="space-y-2 p-3">
                <div class="h-2 w-5/6 rounded bg-stone-100"></div>
                <div class="h-10 w-full rounded bg-stone-50"></div>
                <div class="h-2 w-2/3 rounded bg-stone-100"></div>
              </div>
            </figure>
            <!-- caption under the embed -->
            <div class="mb-4 flex items-center gap-1.5">
              <div class="h-1.5 w-1.5 rounded-full bg-highlight"></div>
              <div class="h-1.5 w-2/5 rounded bg-stone-200"></div>
            </div>
            <!-- rest of the article -->
            <div class="space-y-2">
              <div class="h-2 w-full rounded bg-stone-100"></div>
              <div class="h-2 w-10/12 rounded bg-stone-100"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Trust, as a compact supporting strip under one roof -->
    <div
      class="mt-12 grid gap-px overflow-hidden rounded-2xl border border-sand-200 bg-sand-200 sm:grid-cols-2 lg:grid-cols-4"
    >
      {#each t.trust.cards as card, i}
        <div class="bg-sand-100 p-6">
          <div
            class="mb-3 flex h-9 w-9 items-center justify-center rounded-lg {trustAccents[
              i
            ].box}"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={trustAccents[i].icon}
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              {#if i === 0}
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              {:else if i === 1}
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path
                  d="M7 11V7a5 5 0 0 1 10 0v4"
                />
              {:else if i === 2}
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect
                  x="2"
                  y="14"
                  width="20"
                  height="8"
                  rx="2"
                  ry="2"
                /><line x1="6" y1="6" x2="6.01" y2="6" /><line
                  x1="6"
                  y1="18"
                  x2="6.01"
                  y2="18"
                />
              {:else}
                <path
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                /><polyline points="14 2 14 8 20 8" /><line
                  x1="16"
                  y1="13"
                  x2="8"
                  y2="13"
                /><line x1="16" y1="17" x2="8" y2="17" />
              {/if}
            </svg>
          </div>
          <h3 class="mb-1 text-sm font-bold text-stone-900">{card.title}</h3>
          <p class="text-xs leading-relaxed text-stone-500">
            {card.description}
          </p>
        </div>
      {/each}
    </div>

    <div class="mt-8 text-center">
      <a
        href="/news/how-to-use-evidx"
        class="group inline-flex items-center gap-2 text-sm font-semibold text-stone-700 transition-colors hover:text-sage-700"
      >
        {t.howItWorks.guideLink}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="transition-transform group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
</section>
