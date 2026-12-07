import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, marked } from "marked";
import { slugify } from "./assistant.ts";

/** Markdown → HTML. Content comes only from this repository, so it is trusted. */
export function renderMarkdown(source: string) {
  return marked.parse(source, { async: false });
}

export type TocEntry = { id: string; text: string };

/** Markdown → HTML where every ## heading gets an id, plus the list of those headings (table of contents). */
export function renderMarkdownWithToc(source: string) {
  const toc: TocEntry[] = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const html = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${html}</h${depth}>\n`;
        const id = slugify(text);
        toc.push({ id, text });
        return `<h2 id="${id}">${html}</h2>\n`;
      },
    },
  });
  const html = md.parse(source, { async: false });
  return { html, toc };
}

export function readDiagnosisMarkdown(page: string) {
  return readFileSync(join(process.cwd(), "content", "diagnozy", `${page}.md`), "utf8");
}

/** True when a file referenced as "/dokumenty/x.pdf" exists in /public. */
export function publicFileExists(path: string) {
  return existsSync(join(process.cwd(), "public", path));
}
