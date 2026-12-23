import { getPosts } from "./getPosts";

export async function getPostsAsRSS(kind: "blog" | "note" | "all") {
  const posts = await getPosts(kind, false);

  return posts.map((post) => ({
    title: post.data.title,
    pubDate: post.data.published,
    description: post.data.description,
    link: `/blog/${post.id}`,
  }));
}
