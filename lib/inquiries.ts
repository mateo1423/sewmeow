import fs from "fs";
import path from "path";

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  service: string;
  neededBy: string;
  message: string;
  createdAt: string;
};

const file = path.join(process.cwd(), "data", "inquiries.json");

export function getInquiries() {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8")) as Inquiry[];
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export function addInquiry(input: Omit<Inquiry, "id" | "createdAt">) {
  const all = getInquiries();
  const next: Inquiry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const trimmed = [next, ...all].slice(0, 200);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(trimmed, null, 2));
  return next;
}
