import type { Metadata } from "next";
import Link from "next/link";
import { processSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Process",
  description: "How a SewMeow job moves from the first note to pickup.",
};

export default function ProcessPage() {
  return (
    <main className="wrap section">
      <p className="eyebrow">Process</p>
      <h1>From a photo to a finished seam.</h1>
      <p className="lede">
        You always know the price and the pickup window before the work begins. Custom orders reserve a place with half the quote. Alterations and repairs are paid at pickup.
      </p>
      <div className="steps">
        {processSteps.map((step) => (
          <article className="step" key={step.number}>
            <div className="step-num">{step.number}</div>
            <div className="split">
              <div>
                <h2>{step.title}</h2>
                <p className="kicker">You</p>
                <p>{step.you}</p>
              </div>
              <div className="note">
                <p className="kicker">Studio</p>
                <p>{step.studio}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="cta-row" style={{ marginTop: 28 }}>
        <Link className="btn btn-primary" href="/#book">Start with a quote</Link>
        <Link className="btn btn-ghost" href="/prices">Check prices first</Link>
      </div>
    </main>
  );
}
