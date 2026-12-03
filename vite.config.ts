import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// The whole site is prerendered into build/ and served as static files by GitHub Pages.
			// strict fails the build if any route can't be prerendered. GitHub Pages serves 404.html
			// for unknown paths; it boots the app, which renders +error.svelte.
			adapter: adapter({ fallback: '404.html', strict: true })
		})
	]
});
