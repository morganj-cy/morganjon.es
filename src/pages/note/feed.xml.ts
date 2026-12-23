import rss from "@astrojs/rss";
import { getPostsAsRSS } from "@utils/getPostsAsRSS";

export async function GET(context) {
  const posts = await getPostsAsRSS("note");

  return rss({
    title: "Morgan Jones' Notes",
    description:
      "Personal writing and thinking out loud, with less research behind it. For researched posts, see my Blog.",
    site: context.site,
    items: posts,
    customData: `<language>en-gb</language>`,
  });
}
