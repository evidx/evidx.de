<svelte:head>
	<title>Case Study: National Investigative Newsroom — evidencedesk</title>
</svelte:head>

<article class="pt-32 pb-20 md:pt-40">
	<div class="mx-auto max-w-3xl px-6">
		<a
			href="/#case-studies"
			class="mb-8 inline-flex items-center gap-2 text-sm text-stone-400 transition-colors hover:text-stone-600">
			<svg
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round">
				<path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
			</svg>
			Back to homepage
		</a>

		<div class="mb-4 flex flex-wrap gap-2">
			<span
				class="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-stone-500"
				>Investigative</span>
			<span
				class="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-stone-500"
				>Political reporting</span>
			<span
				class="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-stone-500"
				>On-premises</span>
		</div>

		<h1
			class="font-display text-3xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
			National investigative newsroom
		</h1>
		<p class="mt-4 text-lg text-stone-500">
			How a leading newsroom preserved critical evidence for a political
			accountability story.
		</p>

		<hr class="my-12 border-sand-200" />

		<div class="prose prose-stone max-w-none">
			<h2 class="text-xl font-bold text-stone-900">The challenge</h2>
			<p class="mt-3 leading-relaxed text-stone-600">
				A national newsroom was working on a long-running investigation into
				public officials' social media conduct. Key evidence — tweets, public
				statements, and policy documents — was being deleted or modified faster
				than the team could document it. Standard screenshots were considered
				insufficient as evidence, and manual archiving was eating into
				investigative time.
			</p>

			<h2 class="mt-10 text-xl font-bold text-stone-900">The solution</h2>
			<p class="mt-3 leading-relaxed text-stone-600">
				The newsroom deployed evidencedesk on their own infrastructure, giving
				their investigative team a one-click tool to capture and
				cryptographically sign web content directly from authenticated sessions.
				Each archive was timestamped, signed via C2PA, and stored on-premises —
				fully under the newsroom's control.
			</p>

			<h2 class="mt-10 text-xl font-bold text-stone-900">Key results</h2>
			<div class="mt-6 grid gap-4 sm:grid-cols-3">
				<div
					class="rounded-xl border border-sand-200 bg-sand-50 p-6 text-center">
					<div class="text-3xl font-extrabold text-sage-700">200+</div>
					<p class="mt-1 text-sm text-stone-500">Pages archived</p>
				</div>
				<div
					class="rounded-xl border border-sand-200 bg-sand-50 p-6 text-center">
					<div class="text-3xl font-extrabold text-sage-700">100%</div>
					<p class="mt-1 text-sm text-stone-500">On-premises</p>
				</div>
				<div
					class="rounded-xl border border-sand-200 bg-sand-50 p-6 text-center">
					<div class="text-3xl font-extrabold text-sage-700">0</div>
					<p class="mt-1 text-sm text-stone-500">Data shared externally</p>
				</div>
			</div>

			<blockquote
				class="mt-10 border-l-2 border-sage-300 pl-6 text-lg italic text-stone-500">
				"We needed evidence that would hold up — not just for our editors, but
				for the courts. evidencedesk gave us exactly that, without compromising
				our source protection."
			</blockquote>

			<h2 class="mt-10 text-xl font-bold text-stone-900">What's next</h2>
			<p class="mt-3 leading-relaxed text-stone-600">
				The newsroom is expanding the deployment to additional investigative
				desks and exploring integration with their editorial CMS for direct
				embedding of verified archives in published stories.
			</p>
		</div>

		<div class="mt-16 rounded-2xl bg-stone-800 p-8 text-center md:p-12">
			<h3 class="text-xl font-bold text-white">
				Ready to preserve your newsroom's evidence?
			</h3>
			<p class="mt-2 text-stone-400">
				Let's talk about your investigative workflows.
			</p>
			<a
				href="mailto:hello@evidencedesk.app"
				class="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-stone-900 transition-colors hover:bg-stone-100">
				Get in touch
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
		</div>
	</div>
</article>
