import Link from "next/link";
import { Logo } from "./Logo";
import { studio } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/" className="brand brand-on-dark">
            <Logo />
            <span>{studio.name}</span>
          </Link>
          <p className="footer-lead">{studio.tagline}</p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <p>{studio.hours}</p>
          <p>{studio.visit}</p>
          <p>
            <a href={`mailto:${studio.email}`}>{studio.email}</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Menu</p>
          <p><Link href="/services">Services</Link></p>
          <p><Link href="/process">Process</Link></p>
          <p><Link href="/prices">Prices</Link></p>
          <p><Link href="/promo">Promo</Link></p>
          <p><Link href="/blog">Blog</Link></p>
        </div>
        <div>
          <p className="footer-label">Studio desk</p>
          <p>Posts are added from the private desk.</p>
          <p><Link href="/admin">Open the desk</Link></p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {studio.name}</span>
        <span>{studio.domain}</span>
      </div>
    </footer>
  );
}
