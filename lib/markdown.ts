import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

/** Markdown → HTML. Content comes only from this repository, so it is trusted. */
export function renderMarkdown(source: string) {
  return marked.parse(source, { async: false });
}

export function readDiagnosisMarkdown(page: string) {
  return readFileSync(join(process.cwd(), "content", "diagnozy", `${page}.md`), "utf8");
}

/** True when a file referenced as "/dokumenty/x.pdf" exists in /public. */
export function publicFileExists(path: string) {
  return existsSync(join(process.cwd(), "public", path));
}
