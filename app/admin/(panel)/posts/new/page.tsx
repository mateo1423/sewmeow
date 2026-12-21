import { PostForm } from "@/components/PostForm";
import { saveNewPost } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewPostPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main>
      <h1>New post</h1>
      <PostForm
        action={saveNewPost}
        error={error ? "A post needs a title and some text." : undefined}
      />
    </main>
  );
}
