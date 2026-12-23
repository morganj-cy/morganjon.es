import rss from "@astrojs/rss";
import { getPostsAsRSS } from "@utils/getPostsAsRSS";

export async function GET(context) {
  const posts = await getPostsAsRSS("all");

  return rss({
    title: "Morgan Jones' Blog & Notes",
    description:
      "Both my Blog and Notes. Some researched writing about topics I’m interested in, and some personal writing.",
    site: context.site,
    items: posts,
    customData: `<language>en-gb</language>`,
  });
}
