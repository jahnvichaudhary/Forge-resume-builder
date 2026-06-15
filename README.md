# Forge — Resume Builder

A single-page resume builder. Two templates, a live preview, an AI-style coach
that scores and rewrites your draft, and a one-click PDF export. No signup,
no backend, no telemetry — everything runs in your browser and saves to
`localStorage`.

## Stack
- React 18 + Vite
- Tailwind CSS 3
- `jspdf` + `html2canvas` for PDF export
- `lucide-react` for icons

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview  # http://localhost:4173
```

Default ports only — `5173` for dev, `4173` for preview. No env file needed.

## What's interesting
- **Live preview** beside the editor, with two templates (Classic + Modern split).
- **Resume Coach** — a heuristic scorer (0–100) that tells you what's missing.
- **AI Rewrite (offline)** — bullet-level rewriter that swaps weak verbs ("worked on"
  → "led"), strips filler ("very", "really", "just"), and nudges you to add a metric.
  Pure JS, runs in the browser.
- **PDF export** that respects the on-screen layout, plus a print stylesheet for
  Cmd/Ctrl+P.
- **Import / export JSON** — your whole resume is one file you can keep in git.
- **Accessible** — keyboard friendly, semantic HTML, prefers system fonts after
  Inter/Fraunces load.

## Project layout
```
src/
  App.jsx                 # top-level layout, toolbar, PDF export
  components/Editor.jsx   # form for every section
  templates/              # Classic + Modern resume templates
  utils/ai.js             # rewriter + scorer
  utils/sample.js         # sample + empty resumes
  hooks/useLocalStorage.js
```

## Open in VS Code
1. Unzip `resume-builder.zip`
2. `cd resume-builder && npm install && npm run dev`
3. Open the folder in VS Code

That's it. Happy shipping.
