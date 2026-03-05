<script lang="ts">
  import { useTranslations } from "$lib/i18n";

  const t = useTranslations();
  let { compact = false }: { compact?: boolean } = $props();
</script>

<section id="team" class="{compact ? '' : 'border-t border-sand-200'} py-20 md:py-28">
  <div class="mx-auto max-w-6xl px-6 md:px-24">
    {#if compact}
      <h3 class="mb-12 font-heading text-xl font-semibold text-stone-900">
        {t.team.headline}
      </h3>
    {:else}
      <div class="mb-16 text-center">
        <p
          class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase"
        >
          {t.team.label}
        </p>
        <h2
          class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl"
        >
          {t.team.headline}
        </h2>
      </div>
    {/if}

    <div class="grid gap-12 md:grid-cols-3">
      {#each t.team.members as member}
        <div class="text-left">
          <div class="mb-6 aspect-square w-1/2 md:w-full overflow-hidden rounded-2xl">
            <img
              src={member.photo}
              alt={member.name}
              class="h-full w-full object-cover"
            />
          </div>
          <h3 class="mb-1 text-lg font-bold text-stone-900">
            {member.name}
          </h3>
          {#if member.role}
            <p class="mb-4 text-sm font-medium text-sage-700">
              {member.role}
            </p>
          {/if}
          <p class="text-xs leading-relaxed text-stone-500">
            {member.bio}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>
