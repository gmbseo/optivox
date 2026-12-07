import { getCollection } from "astro:content";

export type BlogService = "website-development" | "seo" | "ai-search-optimization" | "google-maps";

/** Local shape so the UAE typecheck, which does not load this site's content config, still sees a blog post. */
export type BlogPost = {
  id: string;
  body?: string;
  data: {
    title: string;
    metaTitle: string;
    description: string;
    published: Date;
    updated?: Date;
    order: number;
    service: BlogService;
    related: string[];
    faqs: { q: string; a: string }[];
  };
};

export async function loadPosts(): Promise<BlogPost[]> {
  const load = getCollection as unknown as (name: string) => Promise<BlogPost[]>;
  const posts = await load("blog");
  return posts.sort((a, b) => a.data.order - b.data.order);
}
