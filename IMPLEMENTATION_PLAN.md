# SEO remediation plan

Source: external SEO assessment received 2026-11-19. Every claim was checked
against the repo and the live site on 2026-11-20 before being queued. Findings
the report got wrong or that are already done are listed at the bottom so we do
not redo them.

## Triage of the report

| Report claim | Verified status | Action |
|---|---|---|
| www vs non-www mismatch | **True, but inverted.** Vercel 301s `evidx.de` → `www.evidx.de`. The code's `SITE_URL` (`src/lib/seo.ts`) is the apex, so every canonical, hreflang, OG URL and JSON-LD URL points at a redirecting address. `robots.txt` points the sitemap at the apex too. The sitemap itself uses `url.origin` and so lists www. Nav links are relative, not absolute www as the report says. | Stage 1 |
| No `<html lang>` per page | True. `app.html` hardcodes `lang="en"`; only the `<article>` element carries `lang="de"`. | Stage 1 |
| No hreflang on the court articles | **Stale.** Live DE page serves `de`, `en` and `x-default` alternates in head and sitemap. | None |
| No Organization JSON-LD | **Stale.** Rendered site-wide from the layout, with one `sameAs` (LinkedIn). | Stage 3 (enrich) |
| No Article JSON-LD | **Stale.** `BlogPosting` plus `BreadcrumbList` on every post. Author is a bare `Person` name with no URL. | Stage 3 (enrich) |
| Mixed email domains | True. Articles use `hi@evidx.de`; footer, CTA and imprint use `hi@digitalevidencetoolkit.org` via `.env`. A second hardcoded copy lives in `src/lib/i18n/types.ts`. | Stage 2 (decision) + Stage 1 (code) |
| No analytics | **Stale.** GoatCounter (cookieless) already loads from `app.html`. Privacy policy section 6 has a heading but no body mentioning it. | Stage 2 |
| No author pages | True. | Stage 3 |
| Partners / Contact are homepage anchors | True. | Stage 5 |
| No RSS, no categories | RSS: true. Categories: dropped by decision; with nine posts, tag pages would be thin listings. | Stage 4 (RSS only) |
| WACZ article typos | True. Line 19: "does even better :" and "grabs very request". Also found "reality.y." in `beyond-screenshots.md` line 58. | Stage 1 |
| DE meta description too long | True. 242 chars. EN twin is 199. Four other posts are 185 to 217. Target is 150 to 160. | Stage 1 |
| Generic OG image | True for 8 of 9 posts. Only the WACZ post sets `image`. | Stage 4 |
| Name confused with "Evidex" | Plausible, not verifiable from the repo. Title tag already pairs name with descriptor. | Stage 2 (off-repo) + Stage 3 (entity signals) |

## Stage 1: Fix what is actively hurting indexing
**Goal**: One host everywhere, correct language signals, clean metadata. Code only, no copy decisions needed.
**Success Criteria**:
- `SITE_URL` is `https://www.evidx.de`, the host Vercel serves with 200. Canonical, hreflang, OG URLs, JSON-LD URLs, robots `Sitemap:` and sitemap `<loc>` all agree.
- Sitemap builds from `SITE_URL`, not `url.origin`, so the preview deployment cannot leak its own origin.
- `<html lang>` is `de` on the German post and `en` elsewhere, set in `src/hooks.server.ts` via `transformPageChunk`. The route handle can resolve the post via `getPage('news', slug)` for `/news/[slug]`.
- All news descriptions are 150 to 160 chars. Both typos fixed.
- Single source of truth for the contact address: remove the duplicate `MAIL_ADDRESS` constant in `types.ts`.
- Untitled markdown files are treated as drafts: left out of listings and served as 404. Unknown post slugs return 404 instead of 500.
**Tests**:
- `curl -sI https://www.evidx.de/` canonical header value and `<link rel=canonical>` equal the 200 host.
- `curl https://www.evidx.de/sitemap.xml` contains no apex URLs; `robots.txt` Sitemap line matches.
- `curl https://www.evidx.de/news/webarchive-als-beweismittel-vor-deutschen-gerichten | grep '<html'` shows `lang="de"`.
- `pnpm check` passes.
**Status**: Complete

## Stage 2: Measurement and off-repo decisions
**Goal**: Know what is indexed before changing content. No code except the privacy policy line.
**Success Criteria**:
- Site verified in Google Search Console (domain property covers both hosts) and Bing Webmaster Tools. Sitemap submitted in both. URL Inspection run on all 9 posts and recorded.
- `hi@evidx.de` set as `PUBLIC_MAIL_ADDRESS` in Vercel's environment, and the mailbox confirmed to deliver.
- Social bios (LinkedIn, GitHub org, Bluesky/Mastodon if any) carry "evidx – web evidence archiving for newsrooms" and link to the www host.
- Privacy policy section 6 names GoatCounter and states it is cookieless.
**Tests**: GSC shows the sitemap as "Success"; index coverage report lists the posts.
**Status**: In Progress (repo part done; Search Console, Bing, Vercel env and social bios remain)

## Stage 3: Entity and authorship signals
**Goal**: Make "evidx" a recognisable entity and give bylines a home.
**Success Criteria**:
- Organization JSON-LD gains `sameAs` for GitHub, LinkedIn, Bluesky/Mastodon and any directory listings; `founder` entries for the three founders; `parentOrganization` DOT STUDIO GmbH with the Berlin address from the imprint; `email` once decided.
- New route `/team/[slug]` for each founder, driven by the existing `team.members` data in `src/lib/i18n/en.ts` plus a `slug` and `sameAs` per member. Each page emits `Person` JSON-LD.
- Bylines on `/news` and `/news/[slug]` link to the author page. `BlogPosting.author` becomes a `Person` with `url`.
- "The Evidx Team" byline on the how-to post maps to the Organization, not a Person.
- About page gets a sentence explaining the Digital Evidence Toolkit lineage so the second domain is not a mystery.
**Tests**: Google Rich Results test passes for a post and for `/team/basile-simon`; sitemap lists team pages.
**Status**: Complete (sameAs for Niko and Tilman pending)

## Stage 4: Distribution: RSS and share images
**Goal**: Journalists can subscribe, and each post looks like itself when shared.
**Success Criteria**:
- `/news/feed.xml` RSS 2.0 route built from `listPages('news')`, with `<link rel="alternate" type="application/rss+xml">` in the layout and a visible link on `/news`.
- Per-post OG image. Preferred: a `/news/[slug]/og.png` server route rendering title, author and date with `@vercel/og`, used as the default when a post sets no `image`. Fallback if that is painful on the adapter: a one-off script that writes PNGs into `static/og/` at build time.
**Tests**: Feed validates at validator.w3.org/feed; each post's `og:image` returns 200 with image content type and 1200×630 size.
**Status**: Complete

## Stage 5: Pages that can rank
**Goal**: Give the topics the site claims a URL of their own. Needs copy from the team; engineering is light.
**Success Criteria**, one page each, with its own title, description and section in the sitemap:
- `/product` (Features): revive the commented-out `Features` component and nav entry.
- `/security` (Security and eIDAS): back the "eIDAS-aligned" and "courtroom and library-ready" cards with the signing, timestamping and WACZ detail that currently lives only in the WACZ and legal posts.
- `/gdpr` or `/on-premises` (GDPR and on-premises).
- `/newsrooms` (For newsrooms): the pilot pitch.
- `/pilot` (Pricing or pilot terms).
- `/partners` and `/contact` as real pages; header links stop pointing at homepage anchors.
- German-language shell for German posts: "Back to News" and nav labels via a minimal `de` translation, selected by the post's `lang`.
**Tests**: Each page returns 200, has a unique title and description under 160 chars, appears in the sitemap, and is linked from the header or footer.
**Status**: In Progress (contact, partners and German shell done; copy pages blocked on copy)

**Search vocabulary (2026-12-02).** Search Console for digitalevidencetoolkit.org shows impressions, no clicks yet, for "website preservation", "website archiving", "dynamic website archiving", "dynamic website preservation", "online evidence capture" and "online evidence collection tool". evidx's copy says "web evidence" and "preserve web content"; searchers say "online evidence" and "website archiving". Use their words in the `/product` title and H1. A draft post for the "dynamic website" searches is in `src/content/news/how-to-archive-a-dynamic-website.md` (untitled, so not published). DET's `/tools/webpage-archiving/` now points readers here, with `?campaign=dept-*` tags per page for GoatCounter.

## Remaining work (as of 2026-11-20, branch `seo/assessment-fixes`)

Off-repo, for Basile:
- Set `PUBLIC_MAIL_ADDRESS=hi@evidx.de` in Vercel's environment before deploying, or the footer and contact page keep the old address. Confirm the mailbox delivers.
- Verify the domain in Google Search Console and Bing Webmaster Tools, submit `https://www.evidx.de/sitemap.xml`, and run URL Inspection on the posts.
- After deploy, run Google's Rich Results test on a post, a team page and the homepage.
- Update social bios to "evidx – web evidence archiving for newsrooms" with the www link.

Needs input:
- Profile URLs for Niko and Tilman (`sameAs` in `src/lib/i18n/en.ts`).
- Copy for `/product`, `/security`, `/on-premises`, `/newsrooms`, `/pilot`. The commented-out Features copy is not reused because its claims were withdrawn; confirm them before reviving. Reviving it also clears the pre-existing `svelte-check` error about the missing `features` key.
- The WACZ post's frontmatter image is a portrait diagram that crops badly in share cards. Remove `image:` and run `pnpm og what-is-a-wacz-file` to use a generated card instead.

Small follow-ups noticed:
- `/about` has a 21-character meta description; `/imprint` and `/privacy` reuse the homepage description.
- About page sentence "the workflows and journalism" reads as garbled.
- Post titles over 60 characters are cut off in search results.

## Decisions (taken 2026-11-20)

1. **Host.** www is canonical. Code changes only; Vercel redirect stays as is.
2. **Contact email.** `hi@evidx.de` everywhere. Set `PUBLIC_MAIL_ADDRESS` in `.env` and in Vercel's environment; remove the duplicate constant in `types.ts`.
3. **Categories.** Not needed. Nine posts do not justify tag pages. Stage 4 is RSS plus share images only. Existing `tags` support in frontmatter stays unused.
4. **Stage 5 page order and copy.** Still open. Suggested order by search intent: Security and eIDAS, For newsrooms, Product.
5. **Social profiles.** `sameAs` stays LinkedIn only: https://www.linkedin.com/company/evidx. Add others if accounts are created later.

## Out of scope / already done
- hreflang between the court articles: in place in head and sitemap.
- Organization, BlogPosting and BreadcrumbList JSON-LD: in place; Stage 3 only enriches them.
- Analytics: GoatCounter already runs.
- Title tag already pairs the name with a descriptor.
