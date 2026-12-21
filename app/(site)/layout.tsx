import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <div className="top">
        <div className="announce">
          New clients: 15% off a first alteration with code FIRSTSTITCH.{" "}
          <Link href="/promo">See the promo kit</Link>
        </div>
        <Header />
      </div>
      <div id="content">{children}</div>
      <Footer />
    </>
  );
}
