import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Alterations, custom sewing, repairs, home textiles, and occasion wear at SewMeow.",
};

export default function ServicesPage() {
  return (
    <main className="wrap section">
      <p className="eyebrow">Services</p>
      <h1>Work the studio will take.</h1>
      <p className="lede">
        Every job starts with a look at the real garment. If the cloth cannot support the change, we will say so before you spend anything.
      </p>
      <div className="stack">
        {services.map((service) => (
          <article className="card" id={service.id} key={service.id}>
            <p className="kicker">From {service.from.replace("from ", "")} · {service.timeline}</p>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <ul>
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="muted">{service.summary}</p>
            <Link className="btn btn-primary" href="/#book">Ask about {service.name.toLowerCase()}</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
