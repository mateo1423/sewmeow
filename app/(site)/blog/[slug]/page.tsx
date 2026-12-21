import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { formatDate } from "@/lib/format";
import { getPostBySlug } from "@/lib/posts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="wrap section">
      <article className="article">
        <p className="meta">{formatDate(post.createdAt)}</p>
        <h1>{post.title}</h1>
        <p className="lede">{post.excerpt}</p>
        <RichText text={post.body} />
      </article>
      <p style={{ marginTop: 18 }}>
        <Link href="/blog">All posts</Link>
      </p>
    </main>
  );
}
