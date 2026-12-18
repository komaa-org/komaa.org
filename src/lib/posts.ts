import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

// Jekyll permalink "/:categories/:title/" 를 그대로 재현한다.
// :title 은 파일 이름에서 날짜(YYYY-MM-DD-)를 뺀 부분.
export function postSlug(post: Post): string {
  const file = post.id.replace(/\.md$/, "");
  return file.replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

export function postPath(post: Post): string {
  const cats = post.data.categories.join("/");
  return `${cats ? `${cats}/` : ""}${postSlug(post)}`;
}

export function postUrl(post: Post): string {
  return `/${postPath(post)}/`;
}

export async function getPosts(category?: string): Promise<Post[]> {
  const all = await getCollection("posts");
  return all
    .filter((p) => !category || p.data.categories.includes(category))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(d: Date): string {
  // Jekyll 의 date: "%Y-%m-%d" 와 같은 모양. 밴쿠버 시간 기준.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Vancouver" }).format(d);
}

/** activities.yml 의 post 값(날짜 뺀 파일 이름) → 글 주소 */
export async function postUrlBySlug(): Promise<Map<string, string>> {
  const all = await getCollection("posts");
  return new Map(all.map((p) => [postSlug(p), postUrl(p)]));
}
