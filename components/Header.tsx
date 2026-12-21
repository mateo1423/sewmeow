"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  ["/services", "Services"],
  ["/process", "Process"],
  ["/prices", "Prices"],
  ["/promo", "Promo"],
  ["/blog", "Blog"],
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link href="/" className="brand" aria-label="SewMeow home">
          <Logo />
          <span>SewMeow</span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"}>
          {links.map(([href, label]) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
          <Link className="btn btn-primary btn-small" href="/#book">
            Request a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
