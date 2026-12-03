# Hosting plan: Vercel to GitHub Pages

Move www.evidx.de off Vercel and the private repo `dot-studio-code/evidx-web`, to GitHub Pages served from the public repo `evidx/evidx.de` as a fully prerendered SvelteKit site. Deploys work like bsfr and DET: GitHub Actions builds, `peaceiris/actions-gh-pages` pushes the output to `gh-pages`.

Written 2026-12-03. Kept apart from `IMPLEMENTATION_PLAN.md` (SEO work); read that before changing URLs. Delete this file when every stage is complete.

## Findings (2026-12-03)

- **Static build works.** A throwaway clone built with `@sveltejs/adapter-static@4.0.1` after five file changes. All 19 sitemap URLs prerendered. The German post got `<html lang="de">`, since `hooks.server.ts` runs during prerendering. The old slug `private-release-german-legal-framework-web-archives` became a meta-refresh page. Untitled drafts were not built. `404.html`, `sitemap.xml` and `news/feed.xml` were written. Output is 79 MB.
- **Nothing needs a server.** No form actions, `url.searchParams`, runtime fetches or secrets. The two env vars are public and static.
- **Licensed fonts are in the history.** `Equity 230211/` holds the full Equity OTF, TTF and WOFF2 set plus the MB Type licence, which says the fonts cannot be stored "in a location accessible to those who are not licensed users (e.g., a file server or source repository)". `static/ClashGrotesk_Complete/` and `static/ClashGrotesk/` are under the Fontshare EULA, which forbids "uploading them in a public server". `static/EquityA/` and `static/ClashGrotesk/` are still in the tree but no CSS uses them; `app.css` only loads Instrument Sans and Inter (both OFL).
- **The old repo cannot be made public safely.** GitHub keeps every PR's commits under `refs/pull/*`, which a history rewrite cannot remove. Transferring the repo and rewriting it would still expose the fonts, so the public repo starts from a filtered copy.
- **DNS is at Gandi.** Mail goes through Fastmail (MX `in1-smtp` and `in2-smtp.messagingengine.com`, SPF TXT). Search Console verification is a TXT on the apex. Current Vercel records, kept for rollback: apex `A 216.150.1.1`, `www CNAME 11bc8ab6368fe1be.vercel-dns-016.com.`
- **Vercel behaviour today.** `evidx.de` 301s to `www.evidx.de`; `/news/` 308s to `/news`.
- **The `evidx` org.** Free plan, no repos, Basile is the only member (admin), 2FA not required.
- **The old repo.** Open issues #16, #17, #19, #21 and #22. Open PR #31 (`articles-changelog`, Tilman). Unmerged branch `feat/dark-mode` (Niko, one commit from February).

## What leaving Vercel costs

- No PR preview URLs. CI still builds every PR; reviewers can run `pnpm build && pnpm preview` locally.
- Moved slugs get an instant meta refresh instead of a 301. Google treats it as a permanent redirect.
- No trailing-slash cleanup: `/news/` probably 404s instead of redirecting.
- No custom headers. GitHub caches everything for 10 minutes, including the hashed files in `_app/immutable/`.

## Stage 1: Static build
**Goal**: `pnpm build` writes the complete site to `build/` with adapter-static. Work happens on branch `hosting/github-pages`. It lands in the new repo (Stage 3), never in the old repo's `main`, where it would deploy an untested build to Vercel.
**Success Criteria**:
- `@sveltejs/adapter-auto` replaced by `@sveltejs/adapter-static@^4.0.1` in `vite.config.ts`, with `fallback: '404.html'` and `strict: true`.
- `src/routes/+layout.ts` exports `prerender = true`.
- `src/routes/sitemap.xml/+server.ts` and `src/routes/news/feed.xml/+server.ts` export `prerender = true`; server routes do not inherit it from layouts.
- `src/routes/news/[slug]/+page.server.ts` exports `entries()` returning every published post and every redirect slug, so prerendering does not rely on the crawler finding links.
- `static/EquityA/` and `static/ClashGrotesk/` deleted.
- Vercel leftovers removed: the `Cache-Control` headers in the sitemap and feed routes, and the sitemap comment about preview deployments.
- `scripts/check-build.mjs`, with no dependencies, exits non-zero unless every `<loc>` in `build/sitemap.xml` has a matching HTML file in `build/`. Exposed as `pnpm check:build`.
**Tests**:
- `pnpm build` then `pnpm check:build` pass.
- `build/news/webarchive-als-beweismittel-vor-deutschen-gerichten.html` contains `<html lang="de"`.
- `build/news/` has no file for an untitled draft.
- `pnpm check` reports no more errors than on `main`.
**Status**: Complete (2026-12-03). All 19 sitemap URLs build. `pnpm check` has the same single error as `main` (missing `features` key). `pnpm preview` serves `/news`, posts, team pages, the feed and the sitemap with 200, and an unknown post with 404.

## Stage 2: Public repo `evidx/evidx.de`
**Goal**: A public repo in the `evidx` org whose history never contained the licensed fonts, with the co-founders on it.
**Success Criteria**:
- PR #31 left behind in the old repo.
- A fresh clone holding only `main` and `hosting/github-pages`, filtered with `git filter-repo --invert-paths --path 'Equity 230211' --path 'static/WOFF2 font files (best for web)' --path static/ClashGrotesk_Complete --path static/ClashGrotesk --path static/EquityA`. Everything else in the history is kept. Playfair Display (OFL, licence included) stays.
- gitleaks run over the filtered history, with any findings resolved.
- Repo created as `evidx/evidx.de`, public. Not `evidx.github.io`: an org site with a custom domain would put every other evidx Pages site under `www.evidx.de/<repo>`.
- `main` and `hosting/github-pages` pushed. Other branches stay in the old repo.
- The working copy in `sites/evidx-web` uses the new repo as `origin` and keeps the old one as `dot-studio`. Its `main` and `hosting/github-pages` sit on the filtered commits. Its other local branches still carry the old history: never push them to `origin`.
- `nikonikoniko` and `tlmn` invited to the org with write access to the repo. Org requires 2FA, since anyone who can push to `main` can change the live site.
- Open issues handled as decided below.
- Content freeze on the old repo from the cut until Stage 4. Anything merged there in between is ported by hand.
**Tests**:
- `git log --all --name-only --format= | grep -iE 'equity|clash'` in the new repo prints nothing.
- gitleaks reports no leaks.
- `diff -r` between checkouts of the old and new `main` (excluding `.git`) shows only the removed font folders.
**Status**: In Progress. Done 2026-12-03: history filtered (161 commits kept), no font paths left, gitleaks found no leaks in 134 scanned commits, `main` differs from the old one only by `static/ClashGrotesk/` and `static/EquityA/`, `hosting/github-pages` is identical. Both pushed. Issues #16, #17, #19, #21 and #22 copied verbatim as #1 to #5 (the comment on #22 pointed at old #30 and was not copied). Vercel's Git connection is removed, so the old repo no longer deploys and no content freeze is needed; Vercel keeps serving its last deployment until the DNS change. Remaining: org invites and 2FA.

## Stage 3: Deploy workflow and Pages setup
**Goal**: GitHub Actions builds every PR and deploys `main` to GitHub Pages under `www.evidx.de`, checked before any DNS change. There is no staging subdomain (decided 2026-12-03).
**Success Criteria**:
- `.github/workflows/deploy-ghpages.yml`, modelled on DET's:
  - Runs on push to `main`, `pull_request` and `workflow_dispatch`, with `permissions: contents: write`.
  - Steps: `actions/checkout@v4`; `pnpm/action-setup@v4`, which reads `packageManager`; `actions/setup-node@v4` with Node 22 and the pnpm cache; `pnpm install --frozen-lockfile`; `pnpm build`; `pnpm check:build`.
  - `peaceiris/actions-gh-pages@v4` on `main` only, with `publish_dir: ./build` and `cname: www.evidx.de`. Not v3 as in DET: actionlint flags v3's runtime as too old for GitHub Actions.
- `PUBLIC_PRODUCT_NAME=evidx` and `PUBLIC_MAIL_ADDRESS=hi@evidx.de` set in the workflow's `env:`. Both are public and baked in at build time; `.env` stays gitignored. Without them the build fails with `env_invalid`.
- The `gh-pages` branch has a `.nojekyll` (peaceiris adds it by default), otherwise Pages hides `_app/`.
- Pages source is the `gh-pages` branch, custom domain `www.evidx.de`.
- `evidx.de` verified for the org under Settings → Pages, via a TXT record `_github-pages-challenge-evidx.evidx.de` at Gandi.
- The `hosting/github-pages` branch merged by PR.
**Tests**:
- `actionlint` reports no issues. A clean clone without `.env` builds and passes `pnpm check:build` with the workflow's env.
- The PR's CI run builds and skips the deploy step. After merge, `gh-pages` holds `index.html`, `.nojekyll` and `CNAME`.
- Before DNS changes, GitHub Pages answers plain HTTP for the custom domain by `Host` header. With `curl -H 'Host: www.evidx.de' http://185.199.108.153<path>`:
  - `/news` returns 200, not a redirect to `/news/`. SvelteKit writes both `news.html` and a `news/` folder, and Pages' handling of that pair is unverified. If it fails, the fallback is `trailingSlash: 'always'`, which changes every canonical URL: stop and re-plan against `IMPLEMENTATION_PLAN.md`.
  - `/news/does-not-exist` returns 404 with the site's `404.html`.
  - `/news/private-release-german-legal-framework-web-archives` returns the meta-refresh page.
  - `/news/feed.xml`, `/sitemap.xml`, every sitemap path and an `_app/immutable/` asset return 200.
**Status**: In Progress. Workflow written; actionlint clean; CI build simulated in a clean clone. PR #6 open, CI green with the deploy step skipped (2026-12-03). Remaining: domain verification, merge, Pages source, `Host` header checks.

## Stage 4: Cutover and Vercel teardown
**Goal**: www.evidx.de is served by GitHub Pages, the apex redirects to it, and Vercel and the old repo are retired.
**Success Criteria**:
- TTLs on the apex and `www` lowered a day ahead.
- Gandi: apex A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; AAAA records `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`; `www` CNAME to `evidx.github.io`. MX, SPF and `google-site-verification` untouched.
- HTTPS enforced in the Pages settings once GitHub has issued the certificate. GitHub only requests it after DNS points at Pages, so expect a short window where HTTPS fails.
- Domain removed from the Vercel project and its Git integration disconnected. Project deleted after a stable week.
- `dot-studio-code/evidx-web` archived.
- Docs updated:
  - evidx `README.md`: replace the `sv` boilerplate with dev, build, `pnpm og`, deploy and env var notes.
  - `IMPLEMENTATION_PLAN.md`: items about Vercel's environment and Vercel's redirect now point at the workflow env and GitHub's apex redirect.
  - sites repo: `.gitmodules` URL set to `git@github.com:evidx/evidx.de.git`, the `dot-studio` remote removed from the working copy, and the evidx row in `CLAUDE.md` updated (repo, adapter-static, Actions builds PRs and deploys `main` to Pages).
**Tests**:
- `curl -sI https://evidx.de/` returns 301 to `https://www.evidx.de/`.
- `curl -sI https://www.evidx.de/` returns 200 with `server: GitHub.com`.
- Every URL in the live sitemap returns 200.
- Sitemap resubmitted in Search Console; URL Inspection on the homepage and one post shows the live page.
- GoatCounter still records visits, and a test mail to `hi@evidx.de` arrives.
**Rollback**: restore apex `A 216.150.1.1` and `www CNAME 11bc8ab6368fe1be.vercel-dns-016.com.` at Gandi and re-add the domain in Vercel. Keep the Vercel project until the stable week is over.
**Status**: Not Started

## Decisions

1. **Repo home** (2026-12-03): `evidx/evidx.de`, public, in the new evidx org.
2. **PR #31** (2026-12-03): left behind in the old repo.
3. **Issues** (2026-12-03): copied verbatim to the public repo.
4. **No staging subdomain** (2026-12-03): deploy straight to the production domain, checked by `Host` header before the DNS change.
5. **Pages domain** (2026-12-03): `www.evidx.de`, matching `SITE_URL` and the SEO plan's decision 1. GitHub redirects `evidx.de` to it.

## Open

1. Are the co-founders agreed on publishing the source?
2. Is losing PR previews acceptable?
