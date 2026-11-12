<script lang="ts">
  import type { ContentMeta } from "#lib/content.ts";
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();

  let { posts }: { posts: ContentMeta[] } = $props();

  function formatDate(iso?: string): string {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }
</script>

<section class="border-t border-sand-200 bg-sand-50 py-20 md:py-28">
  <div class="mx-auto max-w-6xl px-6">
    <div class="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <div class="max-w-2xl">
        <p class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
          {t.fromTheField.label}
        </p>
        <h2 class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
          {t.fromTheField.headline}
        </h2>
        <p class="mt-4 text-lg text-stone-500">
          {t.fromTheField.description}
        </p>
      </div>
      <a
        href="/news"
        class="inline-flex items-center gap-2 text-sm font-semibold text-sage-700 transition-colors hover:text-sage-900"
      >
        {t.fromTheField.viewAll}
        <svg
          width="14"
          height="14"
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

    <div class="border-t border-stone-200">
      {#each posts as post}
        <a
          href="/news/{post.slug}"
          class="group flex flex-col gap-1.5 border-b border-stone-200 py-6 transition-colors hover:bg-sand-100 md:flex-row md:items-baseline md:gap-8 md:px-2"
        >
          {#if post.date}
            <time
              class="shrink-0 text-xs font-medium tracking-wide text-stone-400 uppercase md:w-32 md:pt-1"
            >
              {formatDate(post.date)}
            </time>
          {/if}
          <div class="flex-1">
            <h3
              class="text-lg font-bold leading-snug text-stone-900 transition-colors group-hover:text-stone-500"
            >
              {post.title}
            </h3>
            {#if post.description}
              <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-500">
                {post.description}
              </p>
            {/if}
          </div>
          <span
            class="mt-2 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-stone-900 md:mt-0 md:self-center"
          >
            {t.fromTheField.readArticle}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </a>
      {/each}
    </div>
  </div>
</section>
