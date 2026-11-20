import { listPages } from "#lib/content.ts";
import { websiteJsonLd } from "#lib/seo.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => {
  return {
    recentPosts: listPages("news").slice(0, 4),
    seo: { jsonLd: [websiteJsonLd()] },
  };
};
