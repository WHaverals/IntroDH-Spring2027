# IntroDH Spring 2027 course site

Read `README.md` (how the site is built and where content lives) and `README_SETUP.md` (developer notes, deploy, to-do list) first.

Rules:
- **Never `git push`, add remotes, or do anything that touches GitHub.** Wouter always does that himself; give him the commands. Local commits only when asked.
- The stack is **Astro** (Node 22+, `npm`), static output, deployed by `.github/workflows/deploy.yml` to GitHub Pages at `/IntroDH-Spring2027`. The design follows Twoism (IBM Plex Mono, sky/Klein `light-dark()` palette, dithered two-tone pictures, no chrome): keep it that way; no new dependencies, frameworks or UI chrome without asking.
- Sessions are front matter in `src/content/weeks/week-NN.md`, never hand-written HTML. Dates are ISO; `type` is one of the keys in `SESSION_TYPES` (`src/consts.ts`).
- Preview: `npm run dev` → http://localhost:4321/IntroDH-Spring2027/ (Claude Desktop: launch config `astro`). Check with `npm run build` before handing over.
- Pictures that go on the site are dithered with `scripts/dither.py` (Pillow + NumPy); never place a plain photograph.
- `~/gitrepos/IntroDH-Fall2024/_modules/` holds the previous edition's readings and materials for reference; its `_text/` folder is off-limits (student records).
