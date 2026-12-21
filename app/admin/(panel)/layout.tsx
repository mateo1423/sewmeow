import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "../actions";
import { isAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAuthed())) redirect("/admin/login");

  return (
    <div className="admin-shell">
      <header className="admin-bar">
        <div>
          <p className="eyebrow">Studio desk</p>
          <strong>SewMeow</strong>
        </div>
        <nav className="row-actions">
          <Link href="/admin">Posts</Link>
          <Link href="/admin/posts/new">New post</Link>
          <Link href="/">View site</Link>
          <form action={logout}>
            <button className="btn btn-small btn-ghost" type="submit">Log out</button>
          </form>
        </nav>
      </header>
      {children}
    </div>
  );
}
