import Link from "next/link";
import { DeletePostButton } from "@/components/DeletePostButton";
import { removePost } from "../actions";
import { formatDate } from "@/lib/format";
import { getInquiries } from "@/lib/inquiries";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function AdminHome({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const posts = getPosts(true);
  const inquiries = getInquiries();

  return (
    <main>
      {saved ? <p className="toast">Saved.</p> : null}
      <div className="section-head">
        <h1>Posts</h1>
        <Link className="btn btn-primary" href="/admin/posts/new">New post</Link>
      </div>
      <p className="hint">
        Service copy, prices, and promo text are edited in <code>lib/site.ts</code>. Posts are edited here.
      </p>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul className="sheet">
          {posts.map((post) => (
            <li key={post.id}>
              <div>
                <strong>{post.title}</strong>
                <div className="meta">
                  {formatDate(post.updatedAt)} ·{" "}
                  <span className={post.published ? "badge" : "badge badge-draft"}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                </div>
              </div>
              <div className="row-actions">
                <Link href={`/blog/${post.slug}`}>View</Link>
                <Link href={`/admin/posts/${post.id}/edit`}>Edit</Link>
                <DeletePostButton action={removePost.bind(null, post.id)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <section className="section">
        <h2>Quote requests</h2>
        {inquiries.length === 0 ? (
          <p className="muted">None yet. They appear when someone uses the form on the home page.</p>
        ) : (
          <ul className="sheet">
            {inquiries.map((inquiry) => (
              <li key={inquiry.id}>
                <div>
                  <strong>{inquiry.name}</strong>
                  <div className="meta">
                    {formatDate(inquiry.createdAt)} · {inquiry.service}
                    {inquiry.neededBy ? ` · needed ${inquiry.neededBy}` : ""}
                  </div>
                  <p>{inquiry.message}</p>
                  <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
