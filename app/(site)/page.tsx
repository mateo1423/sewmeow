import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { formatDate } from "@/lib/format";
import { getPosts } from "@/lib/posts";
import { findPrice, offers, popularPriceIds, processSteps, services, studio } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SewMeow — sewing studio",
  description: studio.tagline,
};

const notices: Record<string, string> = {
  sent: "Got it. We will reply by email with a quote or a question.",
  missing: "Add your name, a real email, and a short note so we can quote the work.",
  email: "That email does not look complete.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const query = await searchParams;
  const notice = query.sent ? notices.sent : query.error ? notices[query.error] : undefined;
  const posts = getPosts().slice(0, 3);
  const popular = popularPriceIds.map((id) => findPrice(id));

  return (
    <main>
      <section className="wrap hero">
        <div>
          <p className="eyebrow">Sewing studio · by appointment</p>
          <h1>Clothes that <em>fit</em> the life you actually live.</h1>
          <p className="lede">
            {studio.name} alters, mends, and makes. You get a written price before a seam is opened, and a piece back that sits the way you asked.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="#book">Request a quote</Link>
            <Link className="btn btn-ghost" href="/prices">See the menu</Link>
          </div>
        </div>
        <aside className="ticket">
          <div className="ticket-top">
            <div>
              <p className="kicker">Now booking</p>
              <h2>Winter hems</h2>
            </div>
            <strong>3–7 days</strong>
          </div>
          <p>Coats, trousers, and the dress that almost works. Most simple alterations are ready within a week.</p>
          <div className="ticket-list">
            <div><dt>Simple hem</dt><dd>from $22</dd></div>
            <div><dt>Written quote</dt><dd>Before we sew</dd></div>
            <div><dt>Fittings</dt><dd>When the piece needs one</dd></div>
          </div>
        </aside>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Current offers</p>
            <h2>Bring a code, leave with a better fit.</h2>
          </div>
          <Link href="/promo">Promo materials</Link>
        </div>
        <div className="grid-3">
          {offers.map((offer) => (
            <article className="offer" key={offer.code}>
              <p className="kicker">{offer.kicker}</p>
              <h3>{offer.title}</h3>
              <p>{offer.detail}</p>
              <strong>{offer.code}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Services</p>
            <h2>What the studio takes in.</h2>
          </div>
          <Link href="/services">Full descriptions</Link>
        </div>
        <div className="grid-3">
          {services.map((service) => (
            <Link className="card card-link" href={`/services#${service.id}`} key={service.id}>
              <p className="kicker">{service.timeline}</p>
              <h3>{service.name}</h3>
              <p>{service.summary}</p>
              <p className="price">from {service.from.replace("from ", "")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Process</p>
            <h2>Five steps, no mystery fees.</h2>
          </div>
          <Link href="/process">How a job moves</Link>
        </div>
        <div className="steps">
          {processSteps.slice(0, 3).map((step) => (
            <article className="step" key={step.number}>
              <div className="step-num">{step.number}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.studio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Prices</p>
            <h2>A few places people start.</h2>
          </div>
          <Link href="/prices">Whole price menu</Link>
        </div>
        <div className="card">
          {popular.map((item) => (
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

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Journal</p>
            <h2>Notes from the cutting table.</h2>
          </div>
          <Link href="/blog">All posts</Link>
        </div>
        <div className="grid-3">
          {posts.map((post) => (
            <Link className="card card-link post-card" href={`/blog/${post.slug}`} key={post.id}>
              <p className="meta">{formatDate(post.createdAt)}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section" id="book">
        <div className="section-head">
          <div>
            <p className="eyebrow">Request a quote</p>
            <h2>Tell us what the garment needs.</h2>
            <p>We reply by email. Studio hours are {studio.hours.toLowerCase()}.</p>
          </div>
        </div>
        <QuoteForm notice={notice} />
      </section>
    </main>
  );
}
