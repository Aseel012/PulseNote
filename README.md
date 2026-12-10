# PulseNote — landing page

A single-page marketing site for PulseNote, a local-first voice-to-Markdown note tool.
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.4, Motion (motion.dev), Figtree + JetBrains Mono via next/font.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Node 20 or newer. No environment variables, no external services, no accounts.

## What is interactive

- **Note preset tabs** (Standup / Bug report / Decision) crossfade the transcript and the Markdown. Arrow keys move between tabs.
- **Play capture** replays the recording line by line, then the Markdown fades back in.
- **Copy Markdown** writes the rendered note to the clipboard and morphs to "Copied", then back to idle.
- **Hold to record** in the workflow section animates only while held.
- **Template and destination pickers** swap the snippet under them.
- **Download** (nav, hero, pricing, closing CTA) opens the platform dialog with copyable install commands. Esc or the backdrop closes it and focus returns to the trigger.
- **Release notes** panel copies the CHANGELOG.md file it displays.
- **Sound toggle** is off by default, persists in localStorage, and fires only on real interactions.

## Structure

```
app/            layout, page, global styles
components/     nav, hero, demo, workflow, features, pricing, changelog (release notes), footer
components/ui/  reveal, magnetic, copy-button, markdown-block, modal, sound-toggle, waveform, section-head
lib/            notes + templates, markdown renderer, demo reducer, copy state, sound engine, site copy
public/sounds/  four soundcn.xyz clips (mp3, ~15 KB total)
scripts/        invariants.mjs
```

## Design

White paper, near-black ink (#0b0c0e), hairlines at #e8e7e3, one accent: cobalt #2444e5. Numerals are always JetBrains Mono with tabular figures, so figures read as data.
Figtree everywhere, JetBrains Mono for labels, paths, Markdown and code.
Layout follows the Aceternity "Product Landing Page" grammar: section index labels, hairline rules, a live app frame in the hero, and specimens instead of screenshots.

## Measured

Lighthouse (production build, localhost): desktop 100 / 100 / 100 / 100, mobile performance 93-96 across runs, accessibility 100, best practices 100, SEO 100. CLS 0 at both. First load JS 162 kB.

`scripts/invariants.mjs` checks duplicate ids, horizontal overflow and elements taller than their container at 375, 768 and 1440.

## Sounds

`public/sounds/*.mp3` are four clips from soundcn.xyz, already decoded and committed. Nothing to fetch.
