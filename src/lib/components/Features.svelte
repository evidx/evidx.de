<script lang="ts">
  import { useTranslations } from "#lib/i18n/index.ts";
  import IconCamera from "#lib/icons/IconCamera.svelte";
  import IconShield from "#lib/icons/IconShield.svelte";
  import IconSliders from "#lib/icons/IconSliders.svelte";

  const groupIcons = [IconCamera, IconShield, IconSliders];

  const t = useTranslations();
  const features = t.features.categories;

  let gridEl: HTMLDivElement | undefined = $state();
  let highlightStyle = $state("opacity: 0;");
  let isHovering = $state(false);

  function handleMouseEnter(e: MouseEvent) {
    const target = e.currentTarget as HTMLElement;
    if (!gridEl) return;
    isHovering = true;
    const gridRect = gridEl.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    highlightStyle = `
			opacity: 1;
			top: ${targetRect.top - gridRect.top}px;
			left: ${targetRect.left - gridRect.left}px;
			width: ${targetRect.width}px;
			height: ${targetRect.height}px;
		`;
  }

  function handleGridLeave() {
    isHovering = false;
    highlightStyle = "opacity: 0;";
  }
</script>

<section id="features" class="border-t border-sand-200 py-20 md:py-28">
  <div class="mx-auto max-w-6xl px-6">
    <div class="mb-16 text-center">
      <p
        class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase"
      >
        {t.features.label}
      </p>
      <h2
        class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl"
      >
        {t.features.headline}
      </h2>
    </div>

    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="relative grid gap-x-12 gap-y-2 md:grid-cols-3"
      bind:this={gridEl}
      onmouseleave={handleGridLeave}
    >
      <!-- Highlight box -->
      <div
        class="pointer-events-none absolute z-0 rounded-xl border border-sage-200 bg-sage-50 transition-all duration-200 ease-out"
        style={highlightStyle}
      ></div>

      {#each features as group, i (group.name)}
        {@const Icon = groupIcons[i]}
        <div>
          <h3
            class="mb-4 flex items-center justify-center gap-2 px-4 pt-2 text-sm font-bold tracking-widest text-stone-400 uppercase"
          >
            <Icon />
            {group.name}
          </h3>
          {#each group.items as feature (feature.title)}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
              class="relative z-10 cursor-default rounded-xl px-4 py-4 transition-colors duration-150"
              onmouseenter={handleMouseEnter}
            >
              <h4 class="mb-1 text-sm text-stone-900 font-semibold">
                {feature.title}
              </h4>
              <p class="text-sm leading-relaxed text-stone-500">
                {feature.description}
              </p>
            </div>
          {/each}
        </div>
      {/each}
    </div>
  </div>
</section>
