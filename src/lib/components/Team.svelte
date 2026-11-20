<script lang="ts">
  import { useTranslations } from "#lib/i18n/index.ts";

  const t = useTranslations();
  let { compact = false }: { compact?: boolean } = $props();
</script>

<section
  id="team"
  class="{compact ? '' : 'border-t border-sand-200'} py-20 md:py-28"
>
  <div class="mx-auto max-w-6xl px-6">
    {#if compact}
      <h3 class="mb-12 font-heading text-xl font-semibold text-stone-900">
        {t.team.headline}
      </h3>

      <div class="grid gap-12 md:grid-cols-3">
        {#each t.team.members as member}
          <div class="text-left">
            <div
              class="mb-6 aspect-square w-1/2 md:w-full overflow-hidden rounded-2xl"
            >
              <img
                src={member.photo}
                alt={member.name}
                class="h-full w-full object-cover"
              />
            </div>
            <h3 class="mb-1 text-lg font-bold text-stone-900">
              <a href="/team/{member.slug}" class="hover:text-sage-700">{member.name}</a>
            </h3>
            {#if member.role}
              <p class="mb-4 text-sm font-medium text-moss-500">{member.role}</p>
            {/if}
            <p class="text-xs leading-relaxed text-stone-500">{member.bio}</p>
          </div>
        {/each}
      </div>
    {:else}
      <div class="mb-16">
        <p
          class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase"
        >
          {t.team.label}
        </p>
        <h2
          class="font-heading text-3xl font-bold tracking-tight text-stone-950 md:text-4xl"
        >
          {t.team.headline}
        </h2>
      </div>

      <div class="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <!-- Group photo: sticky on desktop so it follows the longer text column -->
        <div class="md:self-stretch">
          <div class="overflow-hidden rounded-2xl md:sticky md:top-24">
            <img
              src="/team/group.jpg"
              alt="The team behind evidx"
              class="h-auto w-full"
            />
          </div>
        </div>

        <!-- People listed: founders, then support staff -->
        <div class="space-y-12">
          <div>
            <h3
              class="mb-6 text-xs font-semibold tracking-widest text-stone-400 uppercase"
            >
              {t.team.foundersHeadline}
            </h3>
            <div class="space-y-6">
              {#each t.team.members as member}
                <div>
                  <h4 class="text-lg font-bold text-stone-900">
                    <a href="/team/{member.slug}" class="hover:text-sage-700">{member.name}</a>
                  </h4>
                  {#if member.role}
                    <p class="text-sm font-medium text-moss-500">
                      {member.role}
                    </p>
                  {/if}
                  <p class="mt-1.5 text-sm leading-relaxed text-stone-500">
                    {member.bio}
                  </p>
                </div>
              {/each}
            </div>
          </div>

          {#if t.team.supportStaff.length > 0}
            <div>
              <h3
                class="mb-6 text-xs font-semibold tracking-widest text-stone-400 uppercase"
              >
                {t.team.supportHeadline}
              </h3>
              <div class="space-y-3">
                {#each t.team.supportStaff as member}
                  <div
                    class="grid grid-cols-1 gap-0.5 sm:grid-cols-[2fr_3fr] sm:items-baseline sm:gap-6"
                  >
                    <p class="text-lg font-bold text-stone-900">
                      {member.name}
                    </p>
                    <p class="text-sm text-stone-500">{member.role}</p>
                  </div>
                {/each}
              </div>
            </div>
          {/if}

          {#if t.team.advisors.length > 0}
            <div>
              <h3
                class="mb-6 text-xs font-semibold tracking-widest text-stone-400 uppercase"
              >
                {t.team.advisorsHeadline}
              </h3>
              <div class="space-y-4">
                {#each t.team.advisors as advisor}
                  <p
                    class="text-sm leading-relaxed text-stone-600 [&_a]:font-medium [&_a]:text-moss-600 [&_a]:underline [&_a]:decoration-moss-300 [&_a]:underline-offset-2 hover:[&_a]:text-moss-700 [&_strong]:font-semibold [&_strong]:text-stone-900"
                  >
                    {@html advisor}
                  </p>
                {/each}
              </div>
            </div>
          {/if}
        </div>
      </div>
    {/if}

    {#if t.team.supportStaff.length > 0 && compact}
      <div class="mt-16 pt-0">
        <h3
          class="mb-8 text-xs font-semibold tracking-widest text-stone-400 uppercase"
        >
          {t.team.supportHeadline}
        </h3>
        <div class="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {#each t.team.supportStaff as member}
            <div class="flex items-center gap-4">
              <div
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand-100 text-stone-400"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-stone-900">{member.name}</p>
                <p class="text-xs text-stone-500">{member.role}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/if}

    {#if t.team.advisors.length > 0 && compact}
      <hr class="mt-16 border-sand-200" />
      <div class="mt-12">
        <h3
          class="mb-8 text-xs font-semibold tracking-widest text-stone-400 uppercase"
        >
          {t.team.advisorsHeadline}
        </h3>
        <div class="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {#each t.team.advisors as advisor}
            <p
              class="text-sm leading-relaxed text-stone-600 [&_a]:font-medium [&_a]:text-moss-600 [&_a]:underline [&_a]:decoration-moss-300 [&_a]:underline-offset-2 hover:[&_a]:text-moss-700 [&_strong]:font-semibold [&_strong]:text-stone-900"
            >
              {@html advisor}
            </p>
          {/each}
        </div>
      </div>
    {/if}
  </div>
</section>
