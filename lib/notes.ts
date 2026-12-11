export type ModeId = "standup" | "bug" | "decision";

export interface TranscriptLine {
  at: string;
  text: string;
}

export interface NoteSection {
  heading: string;
  lines: string[];
}

export interface NoteMode {
  id: ModeId;
  label: string;
  file: string;
  duration: string;
  transcript: TranscriptLine[];
  title: string;
  sections: NoteSection[];
}

export const MODES: NoteMode[] = [
  {
    id: "standup",
    label: "Standup",
    file: "standup-2026-12-10.md",
    duration: "0:38",
    title: "Standup — Wed 10 Dec 2026",
    transcript: [
      { at: "00:02", text: "Okay, standup. Yesterday I finished the sync retry loop, and the flaky test is finally gone." },
      { at: "00:16", text: "Today I'm wiring the Obsidian path setting into the exporter, then reviewing Priya's PR." },
      { at: "00:31", text: "Blocker: staging still has the old schema, so I can't test migrations until infra pushes it." },
    ],
    sections: [
      {
        heading: "Yesterday",
        lines: ["- Finished the sync retry loop", "- Removed the flaky `sync.retry` test"],
      },
      {
        heading: "Today",
        lines: ["- Wire the Obsidian path setting into the exporter", "- Review #482"],
      },
      {
        heading: "Blockers",
        lines: ["- Staging is on the old schema; migrations can't be tested until infra pushes it"],
      },
    ],
  },
  {
    id: "bug",
    label: "Bug report",
    file: "bug-export-dupes.md",
    duration: "0:52",
    title: "Bug — duplicate front matter on re-export",
    transcript: [
      { at: "00:03", text: "Bug. If I export the same note twice, the Obsidian file gets two copies of the front matter." },
      { at: "00:21", text: "Steps: record a note, export to the vault, edit the body, then export again. The block is duplicated." },
      { at: "00:44", text: "Expected one block. It looks like the exporter appends instead of replacing." },
    ],
    sections: [
      { heading: "Steps", lines: ["1. Record a note", "2. Export it to the vault", "3. Edit the body, then export again"] },
      { heading: "Expected", lines: ["One front matter block."] },
      { heading: "Actual", lines: ["The block is appended a second time. Suspect `exporter.write()` appends instead of replacing."] },
    ],
  },
  {
    id: "decision",
    label: "Decision",
    file: "adr-014-local-store.md",
    duration: "1:04",
    title: "ADR 014 — Files are the source of truth",
    transcript: [
      { at: "00:04", text: "Decision. Notes stay in SQLite and Markdown, and the file is the source of truth, not the database." },
      { at: "00:26", text: "Reason: people already trust files, and a database-only note is one bad migration from gone." },
      { at: "00:48", text: "Consequence: every write is a file write, so we need a write queue. Fine at one note at a time." },
    ],
    sections: [
      { heading: "Status", lines: ["Accepted 10 Dec 2026"] },
      { heading: "Decision", lines: ["Notes live as Markdown files. SQLite indexes them; it does not own them."] },
      { heading: "Why", lines: ["People already trust files. A database-only note is one bad migration away from gone."] },
      { heading: "Consequences", lines: ["- Every write is a file write", "- A write queue serialises saves", "- Index rebuild is a first-class command: `pn reindex`"] },
    ],
  },
];

export const DEFAULT_MODE: ModeId = "standup";

export function getMode(id: ModeId): NoteMode {
  return MODES.find((mode) => mode.id === id) ?? MODES[0];
}

export interface NoteFile {
  file: string;
  duration: string;
  title: string;
  transcript: TranscriptLine[];
  sections: NoteSection[];
}

const fromMode = (mode: NoteMode): NoteFile => ({
  file: mode.file,
  duration: mode.duration,
  title: mode.title,
  transcript: mode.transcript,
  sections: mode.sections,
});

/** The four notes in the app frame. Each one is a different note, not a rerun. */
export const NOTEBOOK: NoteFile[] = [
  fromMode(MODES[0]),
  fromMode(MODES[1]),
  fromMode(MODES[2]),
  {
    file: "1-1-priya.md",
    duration: "0:58",
    title: "1-1 — Priya, Wed 9 Dec 2026",
    transcript: [
      { at: "00:05", text: "One on one with Priya. She shipped the exporter fix, and review latency is down to a day." },
      { at: "00:24", text: "Her ask: batch the review pings before lunch instead of one at a time through the morning." },
      { at: "00:43", text: "Next: she takes the schema migration, I keep the templates, and we pair on Thursday." },
    ],
    sections: [
      { heading: "Wins", lines: ["- Exporter fix shipped", "- Review latency down to a day"] },
      { heading: "Asks", lines: ["- Batch review pings before lunch", "- Own the schema migration"] },
      { heading: "Next", lines: ["- Pair Thursday on the templates", "- Revisit the queue split at the next 1-1"] },
    ],
  },
];

