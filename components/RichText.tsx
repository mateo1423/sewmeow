import { Fragment, type ReactNode } from "react";

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+]\([^)]+\))/g);
  return parts.filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      const safe =
        href.startsWith("/") ||
        href.startsWith("mailto:") ||
        href.startsWith("https://") ||
        href.startsWith("http://");
      if (safe) {
        const external = href.startsWith("http");
        return (
          <a key={index} href={href} rel={external ? "noreferrer" : undefined}>
            {link[1]}
          </a>
        );
      }
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function RichText({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <div className="rich">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trimEnd());
        if (lines.length === 1 && lines[0].startsWith("## ")) {
          return <h2 key={index}>{inline(lines[0].slice(3))}</h2>;
        }
        if (lines.length === 1 && lines[0].startsWith("# ")) {
          return <h3 key={index}>{inline(lines[0].slice(2))}</h3>;
        }
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index}>
              {lines.map((line) => (
                <li key={line}>{inline(line.slice(2))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index}>
            {lines.map((line, lineIndex) => (
              <Fragment key={lineIndex}>
                {lineIndex > 0 && <br />}
                {inline(line)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
