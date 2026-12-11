import { getMode, type ModeId, type NoteMode, type NoteSection } from "./notes";

/** mm:ss from milliseconds. The capture card's clock is a real stopwatch. */
export function clock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** "Fri 11 Dec 2026", the same shape the preset titles use. */
export function stamp(date = new Date()): string {
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export interface StructuredNote {
  title: string;
  sections: NoteSection[];
}

/**
 * Client-side structuring: the words go into the headings of the template that
 * is selected, by the cues people actually say. Nothing is invented; a sentence
 * that matches no cue lands under Notes, in the order it was spoken.
 */
const CUES: Record<ModeId, { heading: string; match: RegExp }[]> = {
  standup: [
    { heading: "Yesterday", match: /\b(yesterday|finished|shipped|closed|landed|done with)\b/i },
    { heading: "Today", match: /\b(today|now|next|then|working on|wiring|plan to|going to)\b/i },
    { heading: "Blockers", match: /\b(blocker|blocked|stuck|waiting|can't|cannot|issue|problem)\b/i },
  ],
  bug: [
    { heading: "Steps", match: /\b(step|first|then|reproduce|record|click|open|export)\b/i },
    { heading: "Expected", match: /\b(expected|should|supposed|wanted)\b/i },
    { heading: "Actual", match: /\b(actual|instead|but|happens|happened|got|duplicated)\b/i },
  ],
  decision: [
    { heading: "Status", match: /\b(status|accepted|approved|decided to)\b/i },
    { heading: "Decision", match: /\b(decision|we will|we'll|choose|chose|going with|stays?)\b/i },
    { heading: "Why", match: /\b(because|reason|since|why|so that)\b/i },
    { heading: "Consequences", match: /\b(consequence|cost|trade-?off|means|so we|need a)\b/i },
  ],
};

export function structureTranscript(text: string, mode: NoteMode): StructuredNote | null {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.?!])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 1);
  if (!sentences.length) return null;

  const cues = CUES[mode.id] ?? CUES.standup;
  const buckets = new Map<string, string[]>();
  const rest: string[] = [];

  for (const sentence of sentences) {
    const cue = cues.find((item) => item.match.test(sentence));
    if (!cue) {
      rest.push(sentence);
      continue;
    }
    const list = buckets.get(cue.heading) ?? [];
    list.push(sentence);
    buckets.set(cue.heading, list);
  }

  const sections: NoteSection[] = [];
  for (const cue of cues) {
    const lines = buckets.get(cue.heading);
    if (lines?.length) sections.push({ heading: cue.heading, lines: lines.map((line) => `- ${line}`) });
  }
  if (rest.length) sections.push({ heading: "Notes", lines: rest.map((line) => `- ${line}`) });

  return { title: `${mode.label} — ${stamp()}`, sections };
}

/** The words a preset already ships, used when no real transcript exists. */
export function presetTranscript(id: ModeId): string {
  return getMode(id)
    .transcript.map((line) => line.text)
    .join(" ");
}

