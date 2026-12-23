import { getCollection } from "astro:content";

export async function getPosts(
  kind: "blog" | "note" | "all",
  allowDrafts: boolean = false,
) {
  let posts = await getCollection(
    "blog",
    ({ data }) => allowDrafts || !data.draft,
  );

  if (kind !== "all") posts = posts.filter((p) => p.data.kind === kind);

  return posts.sort(
    (a, b) => b.data.published.valueOf() - a.data.published.valueOf(),
  );
}
