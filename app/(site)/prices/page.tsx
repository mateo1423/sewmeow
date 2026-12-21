import type { Metadata } from "next";
import Link from "next/link";
import { priceGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prices",
  description: "SewMeow menu for alterations, repairs, custom sewing, home textiles, and occasion wear.",
};

export default function PricesPage() {
  return (
    <main className="wrap section">
      <p className="eyebrow">Prices</p>
      <h1>The menu, before the exceptions.</h1>
      <p className="lede">
        These are starting prices for ordinary cloth and straightforward construction. Beading, leather, tiny seam allowances, and couture finishing are quoted after we see the piece.
      </p>
      {priceGroups.map((group) => (
        <section className="menu-group" id={group.id} key={group.id}>
          <h2>{group.name}</h2>
          <p className="muted">{group.note}</p>
          <div className="card">
            {group.items.map((item) => (
              <div className="menu-row" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <div className="menu-note">{item.note}</div>
                </div>
                <strong>{item.price}</strong>
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="note">
        <p>Need it inside 48 hours? Rush work is 40% more, and only when the week has room. The rush line is written on the quote before you agree.</p>
        <Link className="btn btn-primary" href="/#book">Request a quote</Link>
      </div>
    </main>
  );
}
