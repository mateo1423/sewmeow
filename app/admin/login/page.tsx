import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { isAuthed } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Studio desk",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await isAuthed()) redirect("/admin");

  return (
    <main className="login-wrap">
      <section className="login-card">
        <Logo />
        <p className="eyebrow">Studio desk</p>
        <h1>Add a post.</h1>
        <p>This page is for the studio only. Quote requests and the journal live behind the password.</p>
        <LoginForm />
      </section>
    </main>
  );
}
