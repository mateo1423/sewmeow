import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { Logo } from "@/components/Logo";
import { PrintButton } from "@/components/PrintButton";
import { captions, offers, socialCards, studio } from "@/lib/site";

export const metadata: Metadata = {
  title: "Promo",
  description: "Current SewMeow offers, social cards, captions, and a printable flyer.",
};

export default function PromoPage() {
  return (
    <main className="wrap section">
      <p className="eyebrow">Promo materials</p>
      <h1>Offers you can post, print, or hand over.</h1>
      <p className="lede">
        Use these on the counter, in a story, or on a neighborhood board. The words match the prices on the menu.
      </p>

      <section className="section">
        <h2>Active offers</h2>
        <div className="grid-3">
          {offers.map((offer) => (
            <article className="offer" key={offer.code}>
              <p className="kicker">{offer.kicker}</p>
              <h3>{offer.title}</h3>
              <p>{offer.detail}</p>
              <strong className="flyer-code">{offer.code}</strong>
              <p className="menu-note">{offer.fine}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Square posts</h2>
        </div>
        <div className="grid-3">
          {socialCards.map((card) => (
            <div className="caption-card" key={card.title}>
              <article className={`social-card tone-${card.tone}`}>
                <p className="kicker">{card.kicker}</p>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.line}</p>
                </div>
                <strong>{card.code}</strong>
              </article>
              <div className="tool-row no-print">
                <CopyButton text={card.caption} />
              </div>
              <p className="menu-note no-print">{card.caption}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Captions</h2>
        <div className="grid-3">
          {captions.map((caption) => (
            <article className="card" key={caption.label}>
              <h3>{caption.label}</h3>
              <p>{caption.text}</p>
              <CopyButton text={caption.text} />
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Cards</h2>
        <div className="grid-2">
          <article className="bizcard">
            <Logo size={72} />
            <div>
              <p className="kicker">Sewing studio</p>
              <h3>{studio.name}</h3>
              <p>{studio.email}</p>
              <p>{studio.domain}</p>
            </div>
          </article>
          <article className="bizcard back">
            <div>
              <p className="kicker">Give this to a friend</p>
              <h3>$15 for both of you</h3>
              <p>When their first paid job is finished, you each get $15 toward the next one.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head no-print">
          <div>
            <h2>Printable flyer</h2>
            <p>Print this page and the header hides itself. Trim to the dashed card.</p>
          </div>
          <PrintButton />
        </div>
        <article className="flyer">
          <p className="kicker">{studio.name} · sewing studio</p>
          <h2>Make it fit.</h2>
          <p>Alterations, repairs, custom clothes, and home textiles. By appointment.</p>
          <ul>
            <li>Simple hems from $22</li>
            <li>Most alterations ready in a week</li>
            <li>A written quote before we sew</li>
          </ul>
          <p className="flyer-code">FIRSTSTITCH · 15% off your first alteration</p>
          <p>{studio.domain} · {studio.email}</p>
        </article>
      </section>
    </main>
  );
}
