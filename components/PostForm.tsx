import type { Post } from "@/lib/posts";
import { SubmitButton } from "./SubmitButton";

export function PostForm({
  action,
  post,
  error,
}: {
  action: (formData: FormData) => void | Promise<void>;
  post?: Post;
  error?: string;
}) {
  return (
    <form className="form" action={action}>
      {error ? <p className="error">{error}</p> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title} required maxLength={140} />
      </label>
      <label>
        Web address
        <input
          name="slug"
          defaultValue={post?.slug}
          maxLength={80}
          placeholder="leave blank to build it from the title"
        />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt} rows={3} maxLength={280} />
      </label>
      <label>
        Post
        <textarea name="body" defaultValue={post?.body} required rows={16} maxLength={20000} />
      </label>
      <p className="hint">
        Leave a blank line between paragraphs. Start a line with ## for a heading, or - for a list item.
        Wrap a phrase in **double asterisks** to make it bold.
      </p>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post ? post.published : true} />
        Published on the blog
      </label>
      <SubmitButton pendingLabel="Saving…">{post ? "Save changes" : "Publish post"}</SubmitButton>
    </form>
  );
}
