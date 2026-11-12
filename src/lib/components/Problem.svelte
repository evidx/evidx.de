<script lang="ts">
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();
</script>

<section class="py-20 md:py-28">
  <div class="mx-auto max-w-6xl px-6">
    <div class="mx-auto max-w-2xl text-center">
      <p
        class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase"
      >
        {t.problem.label}
      </p>
      <h2
        class="font-display text-3xl font-extrabold leading-tight tracking-tight text-stone-900 md:text-4xl"
      >
        {@html t.problem.headline}
      </h2>
      <p class="mt-6 text-lg leading-relaxed text-stone-500">
        {t.problem.description}
      </p>
    </div>

    <div class="mx-auto mt-16 grid max-w-4xl gap-1 md:grid-cols-3">
      <div
        class="rounded-2xl rounded-r-lg bg-sand-100 p-8 md:rounded-r-none md:rounded-l-2xl"
      >
        <div
          class="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-50"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#b91c1c"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 6h18" /><path
              d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"
            /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        </div>
        <h3 class="text-sm font-bold text-stone-900">
          {t.problem.deletedTitle}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-stone-500">
          {t.problem.deletedDesc}
        </p>
      </div>
      <div class="bg-sand-100 p-8">
        <div
          class="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#b45309"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 20h9" /><path
              d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
            />
          </svg>
        </div>
        <h3 class="text-sm font-bold text-stone-900">
          {t.problem.alteredTitle}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-stone-500">
          {t.problem.alteredDesc}
        </p>
      </div>
      <div
        class="rounded-2xl rounded-l-lg bg-sand-100 p-8 md:rounded-l-none md:rounded-r-2xl"
      >
        <div
          class="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-stone-100"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#3b3b5a"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle
              cx="8.5"
              cy="8.5"
              r="1.5"
            /><path d="m21 15-5-5L5 21" />
          </svg>
        </div>
        <h3 class="text-sm font-bold text-stone-900">
          {t.problem.unverifiableTitle}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-stone-500">
          {t.problem.unverifiableDesc}
        </p>
      </div>
    </div>
  </div>
</section>
