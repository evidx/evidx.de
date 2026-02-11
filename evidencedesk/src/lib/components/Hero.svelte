<script lang="ts">
	let phase = $state<
		'idle' | 'deleting' | 'deleted' | 'restoring' | 'restored'
	>('idle');

	const originalWords = ['evidence', 'proof', 'record'];
	let wordIndex = $state(0);
	let currentWord = $derived(originalWords[wordIndex]);
	let displayWord = $state(originalWords[0]);
	let charCount = $state(originalWords[0].length);

	function startAnimation() {
		phase = 'deleting';
		charCount = currentWord.length;
		deleteChars();
	}

	function deleteChars() {
		if (charCount > 0) {
			charCount--;
			displayWord = currentWord.slice(0, charCount);
			setTimeout(deleteChars, 60 + Math.random() * 40);
		} else {
			phase = 'deleted';
			setTimeout(() => {
				phase = 'restoring';
				restoreChars();
			}, 600);
		}
	}

	function restoreChars() {
		if (charCount < currentWord.length) {
			charCount++;
			displayWord = currentWord.slice(0, charCount);
			setTimeout(restoreChars, 50);
		} else {
			phase = 'restored';
			setTimeout(() => {
				phase = 'idle';
				wordIndex = (wordIndex + 1) % originalWords.length;
				displayWord = originalWords[wordIndex % originalWords.length];
				charCount = displayWord.length;
				setTimeout(startAnimation, 2500);
			}, 1500);
		}
	}

	$effect(() => {
		const timer = setTimeout(startAnimation, 2000);
		return () => clearTimeout(timer);
	});
</script>

<section
	class="relative overflow-hidden bg-sand-50 pt-32 pb-20 md:pt-44 md:pb-32">
	<div class="mx-auto max-w-6xl px-6">
		<div class="max-w-2xl">
			<p
				class="mb-4 text-sm font-medium tracking-wide text-stone-500 uppercase">
				For investigative newsrooms
			</p>
			<h1
				class="text-4xl font-extrabold leading-[1.1] tracking-tight text-stone-900 md:text-6xl">
				Your journalists find the&nbsp;
				<span class="relative inline-block">
					<span
						class="transition-colors duration-300 {phase === 'deleting' ||
						phase === 'deleted'
							? 'text-red-400'
							: phase === 'restoring'
								? 'text-sage-600'
								: 'text-stone-900'}">{displayWord}</span
					><span
						class="inline-block w-0.5 animate-pulse {phase === 'deleting' ||
						phase === 'restoring' ||
						phase === 'deleted'
							? 'bg-stone-400'
							: 'bg-transparent'}">&nbsp;</span>
					{#if phase === 'deleted'}
						<span
							class="absolute bottom-0 left-0 h-0.75 w-full animate-pulse rounded bg-red-200"
						></span>
					{/if}
					{#if phase === 'restored'}
						<span
							class="absolute -bottom-1 left-0 h-0.75 w-full rounded bg-sage-400 transition-all duration-500"
						></span>
					{/if}
				</span>.
				<br />
				<span class="text-stone-400">We make sure it holds&nbsp;up.</span>
			</h1>
			<p class="mt-6 max-w-lg text-lg leading-relaxed text-stone-500">
				Capture, cryptographically sign, and preserve web content — creating
				tamper-evident archives that hold up under scrutiny. On your
				infrastructure, under your control.
			</p>
			<div class="mt-10 flex flex-wrap gap-4">
				<a
					href="#contact"
					class="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-stone-800">
					Talk to us
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round">
						<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
					</svg>
				</a>
				<a
					href="#how-it-works"
					class="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50">
					See how it works
				</a>
			</div>
		</div>
	</div>

	<!-- Decorative blurs -->
	<div
		class="pointer-events-none absolute top-20 right-0 -z-10 h-125 w-125 rounded-full bg-sand-200 opacity-60 blur-3xl">
	</div>
	<div
		class="pointer-events-none absolute bottom-0 left-1/4 -z-10 h-80 w-80 rounded-full bg-blush-100 opacity-50 blur-3xl">
	</div>
</section>
