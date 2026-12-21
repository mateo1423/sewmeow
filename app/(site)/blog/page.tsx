import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description: "Studio notes from SewMeow on fittings, mending, and how a quote works.",
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main className="wrap section">
      <p className="eyebrow">Blog</p>
      <h1>Notes from the cutting table.</h1>
      <p className="lede">Short practical notes. New posts are added from the studio desk.</p>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <div className="grid-2">
          {posts.map((post) => (
            <Link className="card card-link" href={`/blog/${post.slug}`} key={post.id}>
              <p className="meta">{formatDate(post.createdAt)}</p>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
