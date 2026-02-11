<script lang="ts">
	import screenshotImg from '$lib/assets/desktop_app_screenshot.png';

	type Phase =
		| 'idle'
		| 'boxing'
		| 'locking'
		| 'locked'
		| 'tampering'
		| 'shaking'
		| 'reverting'
		| 'preserved';

	let phase = $state<Phase>('idle');
	let boxProgress = $state(0); // 0–1 for border draw
	let lockClosed = $state(false);
	let tamperedWord = $state('');
	let showTampered = $state(false);
	let shaking = $state(false);
	let entered = $state(false);
	let entryDone = $state(false);
	let scrollProgress = $state(0);
	let sectionEl: HTMLElement | undefined = $state();

	const originalWord = 'evidence';
	const fakeWord = 'opinion';
	let displayWord = $state(originalWord);

	function sleep(ms: number): Promise<void> {
		return new Promise((r) => setTimeout(r, ms));
	}

	async function animateBox() {
		phase = 'boxing';
		const steps = 30;
		for (let i = 1; i <= steps; i++) {
			boxProgress = i / steps;
			await sleep(20);
		}
	}

	async function animateLock() {
		phase = 'locking';
		await sleep(400);
		lockClosed = true;
		phase = 'locked';
		await sleep(800);
	}

	async function animateTamper() {
		phase = 'tampering';
		// Type out the fake word character by character
		showTampered = true;
		tamperedWord = '';
		for (let i = 0; i < fakeWord.length; i++) {
			tamperedWord = fakeWord.slice(0, i + 1);
			await sleep(70 + Math.random() * 40);
		}
		await sleep(300);
	}

	async function animateShake() {
		phase = 'shaking';
		shaking = true;
		await sleep(600);
		shaking = false;
	}

	async function animateRevert() {
		phase = 'reverting';
		showTampered = false;
		tamperedWord = '';
		displayWord = originalWord;
		await sleep(200);
		phase = 'preserved';
		await sleep(2000);
	}

	async function resetAndLoop() {
		phase = 'idle';
		boxProgress = 0;
		lockClosed = false;
		showTampered = false;
		tamperedWord = '';
		displayWord = originalWord;
		await sleep(2500);
		runAnimation();
	}

	async function runAnimation() {
		await animateBox();
		await animateLock();
		await animateTamper();
		await animateShake();
		await animateRevert();
		await resetAndLoop();
	}

	$effect(() => {
		const timer = setTimeout(runAnimation, 1800);
		return () => clearTimeout(timer);
	});

	// Entrance animation
	$effect(() => {
		const t1 = setTimeout(() => {
			entered = true;
		}, 300);
		// After entrance transition completes, switch to scroll-driven (no CSS transition)
		const t2 = setTimeout(() => {
			entryDone = true;
		}, 1200);
		return () => {
			clearTimeout(t1);
			clearTimeout(t2);
		};
	});

	// Scroll-driven arc animation
	$effect(() => {
		function handleScroll() {
			if (!sectionEl) return;
			const rect = sectionEl.getBoundingClientRect();
			const sectionHeight = rect.height;
			// progress goes from 0 (section top at viewport top) to 1 (section bottom at viewport top)
			const raw = -rect.top / sectionHeight;
			scrollProgress = Math.max(0, Math.min(1, raw));
		}
		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener('scroll', handleScroll);
	});

	// Scroll-driven: move up and fade out at 2x scroll speed
	let scrollY = $derived(-scrollProgress * 2 * 150);
	let scrollOpacity = $derived(Math.max(0, 1 - scrollProgress * 2.5));
</script>

<section
	bind:this={sectionEl}
	class="relative overflow-hidden bg-sand-50 pt-32 pb-20 md:pt-44 md:pb-32">
	<div class="mx-auto max-w-6xl px-6">
		<div class="grid items-center gap-12 md:grid-cols-2">
			<div>
				<p
					class="mb-4 text-sm font-medium tracking-wide text-stone-500 uppercase">
					For investigative newsrooms
				</p>
				<h1
					class="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-stone-900 md:text-6xl">
					Your journalists find the&nbsp;
					<span class="relative inline-block">
						<!-- The preserved word -->
						<span
							class="transition-opacity duration-200"
							class:opacity-0={showTampered}
							class:hero-shake={shaking && !showTampered}>{displayWord}</span>
						<!-- The tampered word overlaid -->
						{#if showTampered}
							<span
								class="absolute inset-0 text-red-400"
								class:hero-shake={shaking}
								>{tamperedWord}<span
									class="inline-block w-0.5 animate-pulse bg-red-300"
									>&nbsp;</span
								></span>
						{/if}
						<!-- Animated border box -->
						<span
							class="pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-md transition-opacity duration-300"
							class:opacity-0={phase === 'idle'}
							style="
							background: transparent;
							border: 2px solid {phase === 'shaking' || phase === 'tampering'
								? '#ef4444'
								: phase === 'preserved'
									? '#889571'
									: '#889571'};
							clip-path: inset(0 {100 - boxProgress * 100}% 0 0);
						"></span>
						<!-- Lock icon -->
						{#if phase !== 'idle' && boxProgress > 0.5}
							<span
								class="absolute -top-5 -right-5 flex h-6 w-6 items-center justify-center rounded-full text-xs transition-all duration-300 md:-top-6 md:-right-6 md:h-7 md:w-7
								{phase === 'shaking' || phase === 'tampering'
									? 'bg-red-100 text-red-500'
									: phase === 'preserved'
										? 'bg-sage-100 text-sage-600'
										: 'bg-sage-100 text-sage-600'}">
								{#if lockClosed && phase !== 'tampering' && phase !== 'shaking'}
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.5"
										stroke-linecap="round"
										stroke-linejoin="round">
										<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
										<path d="M7 11V7a5 5 0 0 1 10 0v4" />
									</svg>
								{:else}
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.5"
										stroke-linecap="round"
										stroke-linejoin="round">
										<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
										<path d="M7 11V7a5 5 0 0 1 9.9-1" />
									</svg>
								{/if}
							</span>
						{/if}
					</span>.
					<br />
					<span class="text-stone-400">We make sure it holds&nbsp;up.</span>
				</h1>
				<p class="mt-8 max-w-lg text-lg leading-relaxed text-stone-500">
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

			<!-- Desktop app screenshot -->
			<div
				class="hidden items-center justify-center md:flex"
				style="
				opacity: {entered ? scrollOpacity : 0};
				transform: translateY({entered ? (entryDone ? scrollY : 0) : 40}px);
				transition: {entryDone
					? 'none'
					: 'opacity 0.8s ease-out, transform 0.8s ease-out'};
			">
				<div class="relative w-full max-w-lg">
					<img
						src={screenshotImg}
						alt="evidencedesk desktop application"
						class="w-full rounded-xl border border-stone-200 shadow-2xl shadow-stone-200/50" />
				</div>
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

<style>
	@keyframes hero-shake {
		0%,
		100% {
			transform: translateX(0);
		}
		10% {
			transform: translateX(-3px) rotate(-0.5deg);
		}
		20% {
			transform: translateX(3px) rotate(0.5deg);
		}
		30% {
			transform: translateX(-4px);
		}
		40% {
			transform: translateX(4px);
		}
		50% {
			transform: translateX(-3px) rotate(-0.3deg);
		}
		60% {
			transform: translateX(3px) rotate(0.3deg);
		}
		70% {
			transform: translateX(-2px);
		}
		80% {
			transform: translateX(2px);
		}
		90% {
			transform: translateX(-1px);
		}
	}

	:global(.hero-shake) {
		animation: hero-shake 0.5s ease-in-out;
	}
</style>
