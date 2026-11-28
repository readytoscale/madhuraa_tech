# Project memory

## Product intent & audience

- Marketing website for **Madhuraa Tech**, an industrial automation company.
- Static, responsive site; no backend or CMS.
- Audience: prospective industrial clients browsing capabilities, projects, and facilities.

## Brand personality & voice

- Professional, industrial, modern tone (inferred from company type and "modern, responsive" framing).
- No specific brand guidelines provided yet.

## Visual design & UX direction

- Modern, responsive layout.
- Key interactive features: project lightbox, category filtering, mobile navigation.
- Content sections rendered dynamically via JS: capabilities, projects, facilities, and likely more.
- Background styling lives in CSS; all textual/section content is JS-generated, so a JS loading failure results in a "plain background only" appearance — a useful diagnostic signal.

## Decisions, constraints & rationale

- Tech stack strictly HTML + CSS + Vanilla JavaScript (no framework), per project spec.
- Build tool: **Vite** (used for bundling/deploy).
- JS files (`js/main.js`, `js/projects.js`) must use **ES modules** (`export`/`import`) and be referenced with `type="module"` so Vite bundles them; plain scripts are ignored by Vite and won't appear in `dist/`.
- Vite config uses a **relative `base`** (`./assets/...`) so the build works on any domain/subfolder, avoiding broken absolute `/assets/...` paths in deployment.
- `projects.js` is imported by `main.js`; HTML has a single module entry point rather than multiple script tags.

## Open questions & assumptions

- Exact content copy and imagery sources are unknown (generated/provided elsewhere).
- Hosting target (root domain vs. subfolder) is assumed variable — relative paths chosen to cover both.
- No `.bolt/prompt` exists yet; if one is added later, it supersedes any conflicting inferred context here.
- Brand colors, typography, and detailed component specs not yet captured; infer from existing CSS as the project evolves.