# Project memory

## Product intent & audience

- Modern visual redesign of the existing Robomavericks team website; goals are improved appearance and UX. Audience: robotics team community (implied).

## Brand personality & voice

- Not yet inferred beyond "modern, non-cookie-cutter" (per `.bolt/prompt` aesthetic standards).

## Visual design & UX direction

- Tailwind CSS classes, React hooks, Lucide React icons; avoid extra UI/icon packages unless required (exists in `.bolt/prompt`; noted only as stack context).
- Stack: Vite + React, JSX, `@/` path alias to `src/`.

## Decisions, constraints & rationale

- Deployment targets GitHub Pages under a repo subpath (`/RoboMavericks_Website/`); root-based asset paths break there — base path must account for the subfolder.
- GitHub Pages must serve the built `dist` output, not source files; a Pages build/publish workflow was missing and needed to be added.

## Open questions & assumptions

- Whether automatic GitHub Pages publishing on push has been set up and verified end-to-end.
- Team content/design details for the redesign not yet provided.