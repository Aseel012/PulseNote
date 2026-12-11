import type { NoteMode } from "./notes";

/**
 * The single Markdown renderer used by the preview and the copy button.
 * Deliberately small: a title, then sections. Every preset produces the same
 * shape, which is what the templates promise.
 */
export function renderNote(note: { title: string; sections: { heading: string; lines: string[] }[] }): string {
  const lines: string[] = [`# ${note.title}`, ""];

  for (const section of note.sections) {
    lines.push(`## ${section.heading}`, "");
    for (const line of section.lines) {
      lines.push(line);
    }
    lines.push("");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

export function renderMarkdown(mode: NoteMode): string {
  return renderNote(mode);
}

/** Real word count of the rendered note, so the page never states an invented figure. */
export function wordCount(source: string): number {
  return source.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;
}

export interface MarkdownToken {
  text: string;
  tone: "head" | "sub" | "mark" | "text" | "mono";
}

/** Line-level tokens for the styled preview. No HTML, no parser dependency. */
export function tokenizeMarkdown(source: string): MarkdownToken[][] {
  return source
    .replace(/\n$/, "")
    .split("\n")
    .map((line) => {
      if (line.startsWith("# ")) return [{ text: "#", tone: "mark" as const }, { text: ` ${line.slice(2)}`, tone: "head" as const }];
      if (line.startsWith("## ")) return [{ text: "##", tone: "mark" as const }, { text: ` ${line.slice(3)}`, tone: "sub" as const }];
      if (line.startsWith("- ")) return [{ text: "– ", tone: "mark" as const }, { text: line.slice(2), tone: "text" as const }];
      return [{ text: line, tone: line ? ("text" as const) : ("text" as const) }];
    });
}

