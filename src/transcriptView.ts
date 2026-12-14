function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function formatBody(text: string): string {
  const blocks = text.trim().split(/\r?\n(?:\r?\n)+/);
  return blocks
    .map((block) => {
      const lines = block.split(/\r?\n/).map((line) => line.trimEnd());
      const isList = lines.every((line) => line.startsWith("- ") || line === "");
      if (isList) {
        const items = lines
          .filter((line) => line.startsWith("- "))
          .map((line) => `<li>${escapeHtml(line.slice(2))}</li>`)
          .join("");
        return `<ul>${items}</ul>`;
      }
      return `<p>${escapeHtml(lines.join(" "))}</p>`;
    })
    .join("");
}

export type TranscriptEntry = {
  title: string;
  blocks: { heading: string; body: string }[];
};

export function parseTranscript(markdown: string): { intro: string; entries: TranscriptEntry[] } {
  const parts = markdown.split(/^## /m);
  const intro = (parts[0] ?? "").replace(/^# Transcript\s*/, "").trim();
  const entries = parts.slice(1).map((part) => {
    const [titleLine, ...rest] = part.split(/\r?\n/);
    const body = rest.join("\n");
    const sections = body.split(/^### /m).filter((section) => section.trim() !== "");
    const blocks = sections.map((section) => {
      const [headingLine, ...sectionRest] = section.split(/\r?\n/);
      return {
        heading: (headingLine ?? "").trim(),
        body: formatBody(sectionRest.join("\n")),
      };
    });
    return { title: (titleLine ?? "").trim(), blocks };
  });
  return { intro, entries };
}

export function renderTranscript(markdown: string): string {
  const { intro, entries } = parseTranscript(markdown);
  const cards = entries
    .map((entry) => {
      const blocks = entry.blocks
        .map((block) => `<section class="entry-block"><h3>${escapeHtml(block.heading)}</h3>${block.body}</section>`)
        .join("");
      return `<article class="entry"><h2>${escapeHtml(entry.title)}</h2>${blocks}</article>`;
    })
    .join("");
  return `<div class="page page-transcript">
      <h1>Transcript</h1>
      <p class="lede">${escapeHtml(intro)}</p>
      <div class="timeline">${cards}</div>
    </div>`;
}
