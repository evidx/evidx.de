<script lang="ts">
	const features = [
		{
			category: 'Capture',
			items: [
				{
					title: 'One-click browser capture',
					description:
						'Capture directly from your browser session — including paywalled and authenticated content.',
				},
				{
					title: 'Full WACZ archive',
					description:
						'Page, assets, DOM snapshot, screenshot, and video via yt-dlp — everything preserved.',
				},
				{
					title: 'Tamper-evident from capture',
					description:
						'Integrity is established at the moment of capture, not after the fact.',
				},
			],
		},
		{
			category: 'Sign',
			items: [
				{
					title: 'C2PA cryptographic signing',
					description:
						'The same open standard used by major international newsrooms and media organizations.',
				},
				{
					title: 'Server-witnessed timestamps',
					description:
						'Timestamps tied to your domain, providing independent proof of when content was archived.',
				},
				{
					title: 'Verifiable chain of custody',
					description:
						'From capture to publication — every step is auditable and transparent.',
				},
			],
		},
		{
			category: 'Control',
			items: [
				{
					title: 'Private by default',
					description:
						'Nothing leaves your machine unless you choose. Your archives, your infrastructure.',
				},
				{
					title: 'Team workspace',
					description:
						'Share and manage archives within your newsroom, with role-based access control.',
				},
				{
					title: 'Interactive replay',
					description:
						'Share a live, explorable version of the archived page — fully verifiable.',
				},
			],
		},
	];

	let gridEl: HTMLDivElement | undefined = $state();
	let highlightStyle = $state('opacity: 0;');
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
		highlightStyle = 'opacity: 0;';
	}
</script>

<section id="features" class="border-t border-sand-200 py-20 md:py-28">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mb-16 text-center">
			<p
				class="mb-3 text-xs font-semibold tracking-widest text-stone-400 uppercase">
				Features
			</p>
			<h2
				class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
				Everything you need to preserve evidence
			</h2>
		</div>

		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="relative grid gap-x-12 gap-y-2 md:grid-cols-3"
			bind:this={gridEl}
			onmouseleave={handleGridLeave}>
			<!-- Highlight box -->
			<div
				class="pointer-events-none absolute z-0 rounded-xl border border-sage-200 bg-sage-50 transition-all duration-200 ease-out"
				style={highlightStyle}>
			</div>

			{#each features as group (group.category)}
				<div>
					<h3
						class="mb-4 pt-2 text-xs font-bold tracking-widest text-stone-400 uppercase">
						{group.category}
					</h3>
					{#each group.items as feature (feature.title)}
						<!-- svelte-ignore a11y_no_static_element_interactions -->
						<div
							class="relative z-10 cursor-default rounded-xl px-4 py-4 transition-colors duration-150"
							onmouseenter={handleMouseEnter}>
							<h4 class="mb-1 text-sm font-bold text-stone-900">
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
