<script lang="ts">
  import { PUBLIC_MAIL_ADDRESS } from "$app/env/public";
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();
</script>

<section id="contact" class="bg-sage-800 py-20 md:py-28">
  <div class="mx-auto max-w-6xl px-6 text-center">
    <h2
      class="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl"
    >
      {t.closingCta.headline}
    </h2>
    <p class="mt-4 text-lg text-sage-300">
      {t.closingCta.description}
    </p>
    <div class="mt-10">
      <a
        href="mailto:{PUBLIC_MAIL_ADDRESS}"
        class="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-sage-900 transition-colors hover:bg-sage-50"
      >
        {t.closingCta.cta}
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
</section>
