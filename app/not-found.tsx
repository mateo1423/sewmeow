import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap not-found">
      <p className="eyebrow">404</p>
      <h1>This seam does not go anywhere.</h1>
      <p>That page is not in the studio.</p>
      <Link className="btn btn-primary" href="/">Back home</Link>
    </main>
  );
}
