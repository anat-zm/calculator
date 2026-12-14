import { describe, expect, it } from "vitest";
import { parseTranscript, renderTranscript } from "./transcriptView.ts";

const sample = `# Transcript

Intro line.

## 2026-12-14 — Example

### Asked

Anat asked for a calculator.

### Decided

- Keep it small.
`;

describe("transcript view", () => {
  it("parses entries into titled cards", () => {
    const parsed = parseTranscript(sample);
    expect(parsed.intro).toContain("Intro line.");
    expect(parsed.entries).toHaveLength(1);
    expect(parsed.entries[0]?.title).toBe("2026-12-14 — Example");
    expect(parsed.entries[0]?.blocks[0]?.heading).toBe("Asked");
  });

  it("renders escaped HTML for the page", () => {
    const html = renderTranscript(sample);
    expect(html).toContain("class=\"timeline\"");
    expect(html).toContain("<h2>2026-12-14 — Example</h2>");
    expect(html).toContain("<li>Keep it small.</li>");
  });

  it("treats CRLF list items as a list", () => {
    const html = renderTranscript(sample.replaceAll("\n", "\r\n"));
    expect(html).toContain("<li>Keep it small.</li>");
  });
});
