"use server";

import { redirect } from "next/navigation";
import { addInquiry } from "@/lib/inquiries";

function clean(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function submitQuote(formData: FormData) {
  const company = clean(formData.get("company"), 200);
  const name = clean(formData.get("name"), 80);
  const email = clean(formData.get("email"), 120);
  const service = clean(formData.get("service"), 80);
  const neededBy = clean(formData.get("neededBy"), 80);
  const message = clean(formData.get("message"), 4000);

  if (company) redirect("/?sent=1#book");

  if (!name || message.length < 8) redirect("/?error=missing#book");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/?error=email#book");

  addInquiry({ name, email, service: service || "Not sure yet", neededBy, message });
  redirect("/?sent=1#book");
}
