export const NAV_LINKS = [
  { href: "#demo", label: "Demo" },
  { href: "#workflow", label: "Workflow" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#release-notes", label: "Release notes" },
];

/** Properties of the product as built, not measurements. */
export const PROOFS = [
  { value: "3", label: "note presets" },
  { value: "2", label: "plans" },
  { value: "1", label: "command to record" },
  { value: "0", label: "accounts needed" },
];

export interface WorkflowStep {
  id: "capture" | "structure" | "sync";
  title: string;
  body: string;
}

export const WORKFLOW: WorkflowStep[] = [
  {
    id: "capture",
    title: "Hold the key. Talk.",
    body: "One shortcut from anywhere starts a recording straight into a temp file. No window to find, no app to switch to. Release, and the transcript is already on disk.",
  },
  {
    id: "structure",
    title: "Pick a template, not a prompt.",
    body: "Standup, bug, decision: each one is a plain Markdown file in ~/.pulsenote/templates. The transcriber fills the headings you wrote and leaves the rest alone. Nothing gets invented.",
  },
  {
    id: "sync",
    title: "Commit it, or drop it in your vault.",
    body: "Point PulseNote at a repo or a folder. Every note lands as one file and one commit, with your message. Notes you edited by hand are never rewritten.",
  },
];

export interface Feature {
  id: "store" | "cli" | "templates" | "git" | "vault" | "network";
  label: string;
  title: string;
  body: string;
}

export const FEATURES: Feature[] = [
  { id: "store", label: "Storage", title: "Notes are files. The index is a cache.", body: "Rebuild it any time with one command. Losing the database costs you nothing but a reindex." },
  { id: "cli", label: "Command line", title: "One command from any repo.", body: "Record, list, search and export without leaving the terminal. Same binary the app runs on." },
  { id: "templates", label: "Templates", title: "Templates you can read.", body: "Headings, front matter, filename pattern. Edit them in the editor you already have open." },
  { id: "git", label: "Git", title: "A commit per note, message included.", body: "Note text as the subject, sections as the body. Your history stays legible." },
  { id: "vault", label: "Vault", title: "Folders respected, front matter kept.", body: "Notes land where the template says. Existing front matter is merged, not replaced." },
  { id: "network", label: "Network", title: "No account, no upload, no telemetry.", body: "Transcription runs on-device. There is no server to trust because there is no server." },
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
    note: "No card for the trial.",
  },
];

/** The changelog the app writes next to your notes. No dates, no release counts. */
export const CHANGELOG_FILE = `# PulseNote release notes

## Capture
- One shortcut records from anywhere, straight to a temp file
- Transcription runs on-device; nothing is uploaded

## Structure
- Templates are Markdown files in ~/.pulsenote/templates
- 3 presets ship: standup, bug, decision
- The headings you write are the headings that get filled

## Sync
- One note becomes one file and one commit
- Obsidian folders are respected; front matter is merged
- Notes you edited by hand are never rewritten

## Fixed
- Writes go through a queue, so two saves cannot race
`;

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Demo", href: "#demo" },
      { label: "Workflow", href: "#workflow" },
      { label: "Pricing", href: "#pricing" },
      { label: "Release notes", href: "#release-notes" },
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
