import fs from "fs";
import path from "path";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

const file = path.join(process.cwd(), "data", "posts.json");

function readAll(): Post[] {
  try {
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw) as Post[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(posts: Post[]) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(posts, null, 2));
}

export function slugify(input: string) {
  const base = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
  return base || "post";
}

function uniqueSlug(posts: Post[], base: string, currentId?: string) {
  let slug = base;
  let n = 2;
  while (posts.some((post) => post.slug === slug && post.id !== currentId)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  return slug;
}

export function plainText(body: string) {
  return body
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[#*_>`-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getPosts(includeDrafts = false) {
  const posts = readAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return includeDrafts ? posts : posts.filter((post) => post.published);
}

export function getPostBySlug(slug: string, includeDrafts = false) {
  return getPosts(includeDrafts).find((post) => post.slug === slug) ?? null;
}

export function getPostById(id: string) {
  return readAll().find((post) => post.id === id) ?? null;
}

export type PostInput = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  published: boolean;
};

export function createPost(input: PostInput) {
  const posts = readAll();
  const now = new Date().toISOString();
  const post: Post = {
    id: crypto.randomUUID(),
    slug: uniqueSlug(posts, slugify(input.slug || input.title)),
    title: input.title,
    excerpt: input.excerpt || plainText(input.body).slice(0, 160),
    body: input.body,
    published: input.published,
    createdAt: now,
    updatedAt: now,
  };
  posts.push(post);
  writeAll(posts);
  return post;
}

export function updatePost(id: string, input: PostInput) {
  const posts = readAll();
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) return null;
  const current = posts[index];
  const next: Post = {
    ...current,
    title: input.title,
    slug: uniqueSlug(posts, slugify(input.slug || input.title), id),
    excerpt: input.excerpt || plainText(input.body).slice(0, 160),
    body: input.body,
    published: input.published,
    updatedAt: new Date().toISOString(),
  };
  posts[index] = next;
  writeAll(posts);
  return next;
}

export function deletePost(id: string) {
  const posts = readAll();
  writeAll(posts.filter((post) => post.id !== id));
}
