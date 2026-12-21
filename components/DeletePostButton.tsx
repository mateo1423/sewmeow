"use client";

export function DeletePostButton({ action }: { action: (formData: FormData) => Promise<void> }) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm("Delete this post? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <button className="btn btn-small btn-danger" type="submit">
        Delete
      </button>
    </form>
  );
}
