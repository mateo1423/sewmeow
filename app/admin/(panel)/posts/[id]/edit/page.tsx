import { notFound } from "next/navigation";
import { PostForm } from "@/components/PostForm";
import { saveExistingPost } from "../../../../actions";
import { getPostById } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const post = getPostById(id);
  if (!post) notFound();

  return (
    <main>
      <h1>Edit post</h1>
      <PostForm
        action={saveExistingPost.bind(null, post.id)}
        post={post}
        error={error ? "A post needs a title and some text." : undefined}
      />
    </main>
  );
}
