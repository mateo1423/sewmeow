"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  createSessionToken,
  expectedPassword,
  passwordsMatch,
  requireAuth,
  sessionCookieOptions,
} from "@/lib/auth";
import { createPost, deletePost, updatePost } from "@/lib/posts";

export async function login(_prev: { error: string }, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!password || !passwordsMatch(password, expectedPassword())) {
    return { error: "That password does not match." };
  }
  const jar = await cookies();
  jar.set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions());
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, "", { ...sessionCookieOptions(), maxAge: 0 });
  redirect("/admin/login");
}

function readPost(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim().slice(0, 140);
  const slug = String(formData.get("slug") ?? "").trim().slice(0, 80);
  const excerpt = String(formData.get("excerpt") ?? "").trim().slice(0, 280);
  const body = String(formData.get("body") ?? "").trim().slice(0, 20000);
  const published = formData.get("published") === "on";
  return { title, slug, excerpt, body, published };
}

function refreshPost(slug: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin");
}

export async function saveNewPost(formData: FormData) {
  await requireAuth();
  const input = readPost(formData);
  if (!input.title || !input.body) redirect("/admin/posts/new?error=missing");
  const post = createPost(input);
  refreshPost(post.slug);
  redirect("/admin?saved=1");
}

export async function saveExistingPost(id: string, formData: FormData) {
  await requireAuth();
  const input = readPost(formData);
  if (!input.title || !input.body) redirect(`/admin/posts/${id}/edit?error=missing`);
  const post = updatePost(id, input);
  if (!post) redirect("/admin");
  refreshPost(post.slug);
  redirect("/admin?saved=1");
}

export async function removePost(id: string) {
  await requireAuth();
  deletePost(id);
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");
  redirect("/admin?saved=1");
}
