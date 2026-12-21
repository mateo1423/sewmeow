import { services } from "@/lib/site";
import { submitQuote } from "@/app/(site)/actions";
import { SubmitButton } from "./SubmitButton";

export function QuoteForm({ notice }: { notice?: string }) {
  return (
    <form className="form" action={submitQuote}>
      {notice ? <p className={notice.startsWith("Got") ? "toast" : "error"}>{notice}</p> : null}
      <div className="form-grid">
        <label>
          Name
          <input name="name" required maxLength={80} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={120} autoComplete="email" />
        </label>
      </div>
      <div className="form-grid">
        <label>
          Service
          <select name="service" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            {services.map((service) => (
              <option key={service.id}>{service.name}</option>
            ))}
          </select>
        </label>
        <label>
          Needed by
          <input name="neededBy" maxLength={80} placeholder="A date, or no rush" />
        </label>
      </div>
      <label>
        What should we know?
        <textarea
          name="message"
          required
          minLength={8}
          maxLength={4000}
          rows={6}
          placeholder="Garment, the change you want, and anything delicate about the cloth."
        />
      </label>
      <label className="hp" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <SubmitButton pendingLabel="Sending…">Request a quote</SubmitButton>
    </form>
  );
}
