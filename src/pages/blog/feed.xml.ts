import rss from "@astrojs/rss";
import { getPostsAsRSS } from "@utils/getPostsAsRSS";

export async function GET(context) {
  const posts = await getPostsAsRSS("blog");

  return rss({
    title: "Morgan Jones' Blog",
    description:
      "Researched writing about topics I’m interested in. For more personal writing, see my Notes.",
    site: context.site,
    items: posts,
    customData: `<language>en-gb</language>`,
  });
}
