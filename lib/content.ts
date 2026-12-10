export const NAV_LINKS = [
  { href: "#demo", label: "Demo" },
  { href: "#workflow", label: "Workflow" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#changelog", label: "Changelog" },
];

export const VERSION = "1.4";

export const SPECS = [
  { value: "0", label: "network calls" },
  { value: "24 MB", label: "signed binary" },
  { value: "SQLite", label: "index on disk" },
  { value: "MIT", label: "templates" },
];

export interface WorkflowStep {
  index: string;
  id: "capture" | "structure" | "sync";
  title: string;
  body: string;
  meta: string;
}

export const WORKFLOW: WorkflowStep[] = [
  {
    index: "01",
    id: "capture",
    title: "Hold the key. Talk.",
    body: "One shortcut from anywhere starts a recording straight into a temp file. No window to find, no app to switch to. Release, and the transcript is already on disk.",
    meta: "⌥ Space · records offline",
  },
  {
    index: "02",
    id: "structure",
    title: "Pick a template, not a prompt.",
    body: "Standup, bug, decision: each one is a plain Markdown file in ~/.pulsenote/templates. The transcriber fills the headings you wrote and leaves the rest alone. Nothing gets invented.",
    meta: "templates / standup.md",
  },
  {
    index: "03",
    id: "sync",
    title: "Commit it, or drop it in your vault.",
    body: "Point PulseNote at a repo or a folder. Every note lands as one file and one commit, with your message. Notes you edited by hand are never rewritten.",
    meta: "git · obsidian · plain files",
  },
];

export interface Feature {
  id: "store" | "cli" | "templates" | "git" | "vault" | "network";
  label: string;
  title: string;
  body: string;
}

export const FEATURES: Feature[] = [
  { id: "store", label: "store / sqlite", title: "Notes are files. The index is a cache.", body: "Rebuild it any time with one command. Losing the database costs you nothing but a reindex." },
  { id: "cli", label: "cli / pn", title: "One command from any repo.", body: "Record, list, search and export without leaving the terminal. Same binary the app runs on." },
  { id: "templates", label: "templates / markdown", title: "Templates you can read.", body: "Headings, front matter, filename pattern. Edit them in the editor you already have open." },
  { id: "git", label: "git / one commit per note", title: "A commit per note, message included.", body: "Note text as the subject, sections as the body. Your history stays legible." },
  { id: "vault", label: "vault / obsidian", title: "Folders respected, front matter kept.", body: "Notes land where the template says. Existing front matter is merged, not replaced." },
  { id: "network", label: "network / none", title: "No account, no upload, no telemetry.", body: "Transcription runs on-device. There is no server to trust because there is no server." },
];

export interface Plan {
  id: "free" | "pro";
  name: string;
  price: { monthly: string; yearly: string };
  cadence: string;
  pitch: string;
  points: string[];
  cta: string;
  note: string;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: { monthly: "$0", yearly: "$0" },
    cadence: "forever",
    pitch: "One machine, unlimited notes.",
    points: ["On-device transcription", "Three built-in templates", "Markdown and clipboard export", "CLI and global shortcut"],
    cta: "Download",
    note: "No card, no account.",
  },
  {
    id: "pro",
    name: "Pro",
    price: { monthly: "$8", yearly: "$6" },
    cadence: "per month",
    pitch: "Every machine, every sync.",
    points: ["Everything in Free", "Custom templates and front matter", "Git commits and Obsidian sync", "Audio kept beside each note", "Priority fixes from me"],
    cta: "Start 14-day trial",
    note: "Yearly billing is $72. Cancel in the app.",
  },
];

export interface Release {
  version: string;
  date: string;
  title: string;
  tags: string[];
  body: string;
  items: string[];
}

export const RELEASES: Release[] = [
  {
    version: "1.4",
    date: "10 Dec 2026",
    title: "Vault folders and a write queue",
    tags: ["sync", "obsidian"],
    body: "Notes now land in the vault folder you choose, and every write goes through a queue so two saves never race.",
    items: ["Per-template destination folders", "Write queue serialises saves", "pn reindex rebuilds the index from files"],
  },
  {
    version: "1.3",
    date: "21 Nov 2026",
    title: "Speaker labels",
    tags: ["transcription"],
    body: "Two voices in a meeting are now two speakers in the transcript, on-device, in about a second per minute of audio.",
    items: ["Speaker labels in the transcript", "Pause detection trims dead air", "Transcripts are searchable from pn find"],
  },
  {
    version: "1.2",
    date: "02 Nov 2026",
    title: "Templates are files",
    tags: ["templates"],
    body: "The three built-in templates moved out of the binary and into ~/.pulsenote/templates, where you can edit them.",
    items: ["Templates read from disk", "Front matter merge on export", "Filename pattern per template"],
  },
  {
    version: "1.1",
    date: "14 Oct 2026",
    title: "Git commits",
    tags: ["git"],
    body: "Point a template at a repository and every note becomes one commit, written with the note's title as the subject.",
    items: ["Commit per note", "Message built from headings", "Never rewrites edited notes"],
  },
  {
    version: "1.0",
    date: "30 Sep 2026",
    title: "First release",
    tags: ["release"],
    body: "Record, structure, export. macOS first, with Windows and Linux a fortnight behind.",
    items: ["Global shortcut", "On-device transcription", "Markdown export"],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Demo", href: "#demo" },
      { label: "Workflow", href: "#workflow" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#changelog" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Features", href: "#features" },
      { label: "Templates", href: "#features" },
      { label: "File format", href: "#features" },
      { label: "CLI", href: "#features" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "hello@pulsenote.app", href: "mailto:hello@pulsenote.app" },
      { label: "Back to top", href: "#top" },
    ],
  },
];
