# Developer notes

Course website for **Introduction to Digital Humanities** (HUM 346 / ENG 256 / CDH 346), Princeton University, Spring 2027. Instructor: Wouter Haverals. Meetings: Tue/Thu 10:40 am–12:00 pm, room TBD, 15 seats, LA or QCR.

`README.md` documents the site itself (stack, where content lives, how a session is written, pictures). These notes cover history, deploy and the to-do list. `notes/design-notes.md` records the design decisions, the taste behind them and what is not on the table; read it before changing the look.

## History

- 2026-11-23: scaffolded as a Jekyll site on the Just the Class template from the Fall 2024 edition (`~/gitrepos/IntroDH-Fall2024`, live at whaverals.github.io/IntroDH-Fall2024), content removed.
- 2026-12-02: rebuilt as an **Astro** site after a redesign research round (report "Keep Jekyll, Shed the Docs Look", then Wouter's choice of the Twoism aesthetic). The Jekyll files, Ruby toolchain and Just the Class template are gone; the content model (weeks, sessions with a type label and collapsible materials, announcements, staff, assignments, policies, resources, licence, citation) is the same, now as front matter and Markdown. Earlier editions for content reference: `~/gitrepos/IntroDH2024` (Spring 2024), `~/gitrepos/IntroDH-Fall2024` (Fall 2024; never copy its `_text/`).
- 2026-12-04: the margin index follows the reader: a click on a week opens it in the index into its sessions, `tree`-style, puts one of them in the box and underlines the week, and scrolling moves the underline; the same for the groups index on the resources pages (`src/lib/rail.ts`). The week in progress says "← this week" (gold was tried and dropped: it read as a guest week). Tables styled in the Twoism manner, with Date and Due on one line and wide tables stacked on phones (`src/lib/table-labels.ts`). Also: "more ↓" on the session box, the keys line at the foot of the window, schedule print 22 → 17 pages, resource names in ink in print, footer reduced to the licence line on paper, a heading on the 404 page, the Email link no longer opens a tab, no line starts with a "·", and the tiger emoji is gone from the Princeton groups.
- 2026-12-03 (later): wide screens (≥ 1200px) use the right margin: the weeks and groups index lines become a `tree`-style rail there, the schedule shows the open session in a ruled box in the margin (one at a time, Escape closes), and a "today" line marks the day in the current week. Chosen from a mock of three treatments (second paper tone, ruled box, dithered frame). Also: j/k/Enter/Esc/? keys on the schedule, and a footer link from every page to its Markdown source on GitHub. Later the same day: the header became the four-hands strip (660×96) on every page, replacing the tall home banner and the 2×2 mark; session labels bold, light inks one step brighter (-650) after a contrast check.
- 2026-12-03: resources pages rebuilt as name | note rows (notes were behind a ▸ drawer per item), with a "Groups:" jump line under the title, optional `short` group labels, and group links on `/resources/`. Tools redrafted (13 groups, 108 entries). Datasets regrouped into 12 groups: the 37-entry "Historical Texts and Documents" split into Libraries / Literature / History, "Miscellaneous" split into "Games and Popular Culture" / "People, Places and Records", and the intro's search engines and other people's lists made into two groups at the end.

## Stack

- Astro 7 (static), `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`; `satori` + `sharp` generate the Open Graph images at build time. Node 22+, npm. No client-side framework; one 6-line script for printing.
- Design after [Twoism](https://github.com/esafev/twoism) (MIT): IBM Plex Mono (self-hosted, OFL), sky paper `#e6effb` / Klein blue `#0a2675` dark mode via CSS `light-dark()`, two-tone Atkinson-dithered pictures, no header bar, text nav line.
- The four hues of the HUM publicity image are the accent inks: blue = Discussion, red = Lab, teal = Present, gold = guests, field trips, due dates and the recess. Tokens in `src/styles/global.css`.
- Source image for the strip and mark: `~/Desktop/intro-dh-course-images/dh-course-images/_for-HUM-publicity/` (not in the repo). Regenerate with `python3 -I scripts/dither.py public src/assets/wouter.jpg`.

## Local preview

```bash
cd ~/gitrepos/IntroDH-Spring2027 && npm install
```
```bash
cd ~/gitrepos/IntroDH-Spring2027 && npm run dev
```

Then open http://localhost:4321/IntroDH-Spring2027/ (the site is served under its GitHub Pages base path, also locally). `npm run build` type-checks the content (a bad `type:` or date names the file) and writes `dist/`.

Upgrading: once a year, before the semester, `npx @astrojs/upgrade`, then `npm run build`.

## Deploy

- GitHub repo: `WHaverals/IntroDH-Spring2027` (public). Live URL: https://whaverals.github.io/IntroDH-Spring2027/
- **Wouter always pushes himself. Tools/assistants never push, add remotes, or publish.**
- `.github/workflows/deploy.yml` builds with `withastro/action` and deploys on every push to `main`. Settings → Pages → Source must be **GitHub Actions** (it already was for the Jekyll workflow).
- `astro.config.ts` sets `site` and `base`; `base` must match the repo name.

Connect the remote (once per clone), then push with upstream tracking the first time:

```bash
cd ~/gitrepos/IntroDH-Spring2027 && git remote add origin https://github.com/WHaverals/IntroDH-Spring2027.git
```
```bash
cd ~/gitrepos/IntroDH-Spring2027 && git push -u origin main
```

## To do

- [ ] Verify class dates in `src/content/weeks/` against the Spring 2027 academic calendar. Placeholders: first class Tue Jan 26, recess after week 6 (Mar 9/11 skipped), last class Apr 22; recess dates in `src/consts.ts`.
- [ ] Weeks 1–3 carry Fall 2024 readings as sample content (Perusall links point at the Fall 2024 course); weeks 4–12 are placeholders. Write the Spring 2027 syllabus.
- [ ] Course description (`src/content/intro.mdx`, currently adapted from Fall 2024), assignments, policies (`src/pages/*.mdx`), resources (`src/content/resources/*.md`), office hours and room (`src/content/staff/wouter.md`, `src/consts.ts`).
- [ ] Resources: the Fall 2024 lists were ported as they were on 2026-12-02. `notes/resources-review.md` (same day) has the link check and ~50 candidate datasets per group; all link fixes and the recommended candidates are applied (135 datasets); pruned; still to decide: the `# maybe` candidates. Tools: redrafted 2026-12-03 (13 groups, 108 entries; reasoning in the review note); still to decide: the 24 maybes listed there. Tutorials: redrafted 2026-12-03 (13 groups, 86 entries; reasoning in the review note); still to decide: the 48 maybes listed there. Delete the review note once the three maybe lists are settled.
- [ ] Confirm the credit line and cropping terms for the HUM publicity photographs; add the credit under the banner if required.
- [ ] Citation: reuse DOI 10.5281/zenodo.11100458 (Spring 2024 deposit) or make a new Zenodo deposit for Spring 2027, ideally with a concept DOI; update `CITATION` in `src/consts.ts`.
- [ ] Decide on site search (none now; Pagefind is a small post-build step if wanted), and on Playlist / Acknowledgements pages (dropped from the nav; can return as Markdown pages or footer links).
- [ ] Slack / Perusall links for Spring 2027 if used again.
- [ ] Open Graph image: generated text card now; optionally compose one from the four panels (1200×630).
- [ ] Add a Spring 2027 entry to the Teaching page of the personal site (`~/gitrepos/whaverals.github.io/content/teaching/index.md`).
