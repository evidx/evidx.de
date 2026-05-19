import { listPages } from "$lib/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => {
  return {
    recentPosts: listPages("news").slice(0, 3),
  };
};
