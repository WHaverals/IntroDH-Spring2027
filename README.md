# Introduction to Digital Humanities — Spring 2027 (site)

Course website for HUM 346 / ENG 256 / CDH 346, Princeton University. An [Astro](https://astro.build) site, static output, hosted on GitHub Pages at `whaverals.github.io/IntroDH-Spring2027`.

Design after [Twoism](https://github.com/esafev/twoism) by Vlad Esafev (MIT): IBM Plex Mono, sky paper / Klein blue dark mode via `light-dark()`, two-tone Atkinson-dithered pictures, no chrome.

The text column is left-anchored and 44em wide. On screens of 1200px and wider the right margin carries the page's index as a tree (`Weeks/` on the schedule, `Groups/` on the resources pages). The index underlines the entry the reader is on: the one just clicked, or, once they scroll, the one at the top of the window. On the schedule an open session shows its materials in a ruled box there, one at a time, instead of inline; the week the reader is on opens in the index into its sessions and its next session (else its first) is in the box, so the box follows the reader through the term; a click on a session's line in the index or its row puts that session there, and "more ↓" on the box's bottom edge says when the materials run on. In term time the week in progress says "← this week" in the index, and a gold "today" line marks the day in that week. Narrower screens and print keep the inline index line and the inline drawers. On the schedule, `j` and `k` move between sessions, Enter opens one, Escape closes the box until the next click, and `?` shows a line at the foot of the window that says so.

Tables in the Markdown pages have grey headings and a hairline between rows. On the pages that use `PageLayout`, each cell carries its column heading (`src/lib/table-labels.ts`), so Date and Due columns stay on one line and tables of four or more columns become label | value rows on phones. Every page's footer links the Markdown file it is written in (`sourceFor()` in `src/lib/url.ts`). The styles are in `src/styles/global.css` (index, box, today line, tables, print); the index logic is `src/lib/rail.ts`, the rest of the schedule's the script in `src/pages/schedule.astro`.

## Run

```sh
npm install
npm run dev        # http://localhost:4321/IntroDH-Spring2027/
npm run build      # type-check + static build into dist/
```

Node 22+. Astro is pinned by `package-lock.json`; upgrade once a year, before the semester, with `npx @astrojs/upgrade`.

## Where things live

| What | Where |
| --- | --- |
| Course facts, nav, links, citation, session types | `src/consts.ts` |
| Course description (home page) | `src/content/intro.mdx` |
| Weeks and sessions | `src/content/weeks/week-NN.md` (front matter = sessions, body = week description) |
| Staff | `src/content/staff/*.md` |
| Announcements (also the RSS feed) | `src/content/announcements/*.md` |
| Assignments, Policies | `src/pages/*.mdx` |
| Resources | `src/pages/resources/index.mdx` (introduction) and `src/content/resources/*.md` (one sub-page each: front matter = grouped lists, body = introduction) |
| Typography, colours, print | `src/styles/global.css` |
| Dithered pictures (mark, banner, portraits) | `public/*.webp`, made by `scripts/dither.py` |

A session is front matter, never HTML:

```yaml
sessions:
  - date: 2027-02-09
    type: lab            # discussion | lab | present | guest | field-trip | no-class
    title: Data cleaning with OpenRefine
    slides: https://...
    readings:
      - cite: 'Author. "Title." In *Book*, 1–20. City: Press, 2019.'   # *italics*, [text](url)
        url: https://app.perusall.com/...                               # links the title
        optional: true
    prep:
      - 'Install [OpenRefine](https://openrefine.org/).'
    due: 'Annotations and a reflection in #reflections by Mon Feb 8, 11:59 pm'
    location: 'Firestone Library, C-level'
```

A typo in `type:` or a malformed date fails the build and names the file. The week whose dates include today opens by default; `recessAfter: true` on a week inserts the recess line after it (dates in `src/consts.ts`).

A resource list is front matter too; each file in `src/content/resources/` becomes `/resources/<file name>/` and is listed on `/resources/` in `order`:

```yaml
title: Tools
order: 2
groups:
  - title: Text Analysis        # optional; a group without a title is a plain list
    short: Text                 # optional; stands in for the title in the groups line and on /resources/
    items:
      - name: Voyant Tools
        url: https://voyant-tools.org/
        note: 'Web-based text analysis environment.'   # inline Markdown, optional; shown beside the name
```

Each item is a row: the name links to the source, the note beside it says what it is. A page with two or more titled groups gets a "Groups:" line under its title that jumps to each group.

## Pictures

`scripts/dither.py` (Python 3, Pillow, NumPy) turns the four-panel HUM image into the 1×4 strip that heads every page (660×96 CSS px, each panel a centred landscape band) and the 2×2 mark (kept for later use), one ink per panel, and a photo into a single-ink portrait; each has a light and a dark version. Files are dithered at 2× the CSS size and saved 3× nearest-upscaled, so they are crisp at 1×, 2× and 3× screens (Twoism's trick).

```sh
python3 -I scripts/dither.py public [path/to/portrait.jpg]
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `withastro/action` installs from the lockfile, builds `dist/` and deploys it to GitHub Pages (Settings → Pages → Source: GitHub Actions). Wouter pushes; nothing here pushes.

Licences: site code MIT (derived from Twoism), content CC BY-NC 4.0, IBM Plex Mono SIL OFL — see `LICENSE`. Developer notes and the to-do list are in `README_SETUP.md`.
