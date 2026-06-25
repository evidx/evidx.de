<script lang="ts">
  import { useTranslations } from "$lib/i18n";

  const t = useTranslations();
</script>

<section id="how-it-works" class="border-t border-sand-200 bg-sand-50 py-20 md:py-28">
  <div class="mx-auto max-w-6xl px-6">
    <div class="mx-auto mb-16 max-w-2xl text-center">
      <p class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
        {t.howItWorks.label}
      </p>
      <h2
        class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl"
      >
        {t.howItWorks.headline}
      </h2>
      <p class="mt-4 text-lg text-stone-500">
        {t.trust.headline}
        {t.trust.description}
      </p>
    </div>

    <div class="grid gap-8 md:grid-cols-3">
      <!-- Capture -->
      <div
        class="group relative rounded-2xl border border-stone-100 bg-sand-50 p-8 transition-all hover:border-stone-200 hover:bg-sand-100"
      >
        <div class="mb-6 flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-500 text-sm font-bold text-white"
          >
            1
          </div>
          <div class="h-px flex-1 bg-sage-200"></div>
        </div>
        <h3 class="mb-3 text-lg font-bold text-stone-900">
          {t.howItWorks.captureTitle}
        </h3>
        <p class="text-sm leading-relaxed text-stone-500">
          {t.howItWorks.captureDesc}
        </p>
        <div class="mt-6 rounded-xl border border-stone-100 bg-white p-4">
          <div class="flex items-center gap-3">
            <div class="flex gap-1.5">
              <div class="h-2.5 w-2.5 rounded-full bg-stone-200"></div>
              <div class="h-2.5 w-2.5 rounded-full bg-stone-200"></div>
              <div class="h-2.5 w-2.5 rounded-full bg-stone-200"></div>
            </div>
            <div class="h-5 flex-1 rounded bg-stone-50"></div>
          </div>
          <div class="mt-3 flex items-center justify-center py-6">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 transition-colors group-hover:bg-sage-200"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3a3681"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline
                  points="7 10 12 15 17 10"
                /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Organise and research -->
      <div
        class="group relative rounded-2xl border border-stone-100 bg-sand-50 p-8 transition-all hover:border-stone-200 hover:bg-sand-100"
      >
        <div class="mb-6 flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-500 text-sm font-bold text-white"
          >
            2
          </div>
          <div class="h-px flex-1 bg-sage-200"></div>
        </div>
        <h3 class="mb-3 text-lg font-bold text-stone-900">
          {t.howItWorks.verifyTitle}
        </h3>
        <p class="text-sm leading-relaxed text-stone-500">
          {t.howItWorks.verifyDesc}
        </p>
        <div class="mt-6 rounded-xl border border-stone-100 bg-white p-4">
          <div class="space-y-2 py-4">
            {#each [t.howItWorks.c2paValid, t.howItWorks.timestampVerified, t.howItWorks.chainIntact] as item}
              <div class="flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3a3681"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
                    points="22 4 12 14.01 9 11.01"
                  />
                </svg>
                <span class="text-xs text-stone-500">{item}</span>
              </div>
            {/each}
          </div>
        </div>
      </div>

      <!-- Share -->
      <div
        class="group relative rounded-2xl border border-stone-100 bg-sand-50 p-8 transition-all hover:border-stone-200 hover:bg-sand-100"
      >
        <div class="mb-6 flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-500 text-sm font-bold text-white"
          >
            3
          </div>
          <div class="h-px flex-1 bg-sage-200"></div>
        </div>
        <h3 class="mb-3 text-lg font-bold text-stone-900">
          {t.howItWorks.shareTitle}
        </h3>
        <p class="text-sm leading-relaxed text-stone-500">
          {t.howItWorks.shareDesc}
        </p>
        <div class="mt-6 rounded-xl border border-stone-100 bg-white p-4">
          <div class="flex items-center justify-center py-4">
            <div class="flex -space-x-2">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blush-100 text-xs font-semibold text-blush-400"
              >
                J
              </div>
              <div
                class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sage-100 text-xs font-semibold text-sage-700"
              >
                E
              </div>
              <div
                class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-secondary-100 text-xs font-semibold text-secondary-500"
              >
                L
              </div>
            </div>
          </div>
          <div class="mt-2 flex items-center justify-center gap-2">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3a3681"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path
                d="m9 12 2 2 4-4"
              />
            </svg>
            <span class="text-xs font-medium text-sage-700"
              >{t.howItWorks.verifiableByAnyone}</span
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Trust, as a compact supporting strip under one roof -->
    <div
      class="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-100 bg-stone-100 sm:grid-cols-2 lg:grid-cols-4"
    >
      {#each t.trust.cards as card, i}
        <div class="bg-sand-50 p-6">
          <div
            class="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-sage-50"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3a3681"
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
          <p class="text-xs leading-relaxed text-stone-500">{card.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
