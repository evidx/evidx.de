// Check the static build: every URL in build/sitemap.xml must have a
// prerendered HTML file. Run after `pnpm build`; exits non-zero and lists
// the missing pages otherwise.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BUILD_DIR = 'build';
const sitemapPath = join(BUILD_DIR, 'sitemap.xml');

if (!existsSync(sitemapPath)) {
	console.error(`${sitemapPath} not found. Run \`pnpm build\` first.`);
	process.exit(1);
}

const locs = [...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === 0) {
	console.error(`${sitemapPath} lists no URLs.`);
	process.exit(1);
}

/** The file adapter-static writes for a URL path, with SvelteKit's default trailingSlash 'never'. */
function fileFor(pathname) {
	const path = decodeURIComponent(pathname);
	return path === '/' ? 'index.html' : `${path.slice(1)}.html`;
}

const missing = locs.filter((loc) => !existsSync(join(BUILD_DIR, fileFor(new URL(loc).pathname))));
if (missing.length > 0) {
	console.error(`${missing.length} of ${locs.length} sitemap URLs have no page in ${BUILD_DIR}/:`);
	for (const loc of missing) console.error(`  ${loc}`);
	process.exit(1);
}

console.log(`All ${locs.length} sitemap URLs have a page in ${BUILD_DIR}/.`);
