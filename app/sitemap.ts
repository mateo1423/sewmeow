import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/process", "/prices", "/promo", "/blog"].map((path) => ({
    url: `https://sewmeow.io${path || "/"}`,
    lastModified: new Date(),
  }));
  const posts = getPosts().map((post) => ({
    url: `https://sewmeow.io/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
  }));
  return [...pages, ...posts];
}
