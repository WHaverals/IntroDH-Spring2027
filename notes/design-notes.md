# Design notes

What the site looks like, why, and how to keep it that way. For a design session, or for this one after a long run. Written 3 December 2026, after the resources redesign and the wide-screen margin work. `README.md` says where things live; this says what we decided and what we will not do.

## 1. The idiom

The site is a sheet of paper with text on it, after [Twoism](https://github.com/esafev/twoism). The text is the interface: no header bar, no boxes, no buttons, no icons, no cards, no shadows. Navigation is a line of words. Section labels are grey words with a colon. Pictures are two-tone and dithered, never photographs. One typeface, one size, two weights. Light and dark follow the operating system.

What this buys: a page that loads in a blink, reads like a document, prints like one, and looks like nothing else a student sees that day. What it costs: there is no visual hierarchy to hide behind, so every line has to earn its place. Trim before you decorate.

## 2. Wouter's taste, as shown in practice

- Minimal and clear, "no bells and whistles". He will say "leave it like it is" and means it.
- He wants honest judgement, with pushback where warranted, and then he decides fast, usually in one line. Give two or three options with a recommendation; he picks.
- Show, do not describe: a static mock in the scratchpad, served on a local port, screenshotted at phone, laptop and wide widths, convinced him in one round where prose would have taken three.
- Small touches that say "computer" without saying it are welcome (the `tree` rail, the ruled box, the source link, the keys). Anything that reads as a skin, a gimmick or a trend is not ("not too cringy").
- Lists are content: he keeps tools worth knowing even when the class does not reach them, and he wants the description visible, in one or two sentences. He dislikes counts and metadata in front of content ("108 tools:").
- He is aware of AI fatigue among students; the site should feel like humanities, with the computer as the instrument.

## 3. Type, colour, measure

Tokens in `src/styles/global.css`.

- **Type:** IBM Plex Mono, self-hosted (Regular, SemiBold, Italic). Body `0.9375rem` (15 px at the default), line-height 1.6, `-webkit-font-smoothing: antialiased`. Headings are body size, weight 600; `h2.label` is the grey-with-colon section label. `hyphens: manual` and `text-wrap: pretty`: typewriter, not newspaper. No other sizes except `.small` (0.9em) in the footer.
- **Paper and ink:** light = sky `#e6effb` paper, ink `#142033`, muted `#4a586e`; dark = Klein `#0a2675` paper, ink `#ddd8cc`, muted `#b4bccb`. Switched with `light-dark()`, no toggle. A second paper tone (`--theme-code-block`, sky-medium / Klein-medium) exists for code blocks and selection; it was tried as a panel fill and set aside, but it is the only legitimate "surface" tone if one is ever needed.
- **The four inks** come from the HUM publicity image and are used only as text colour: blue = Discussion, red = Lab, teal = Present, gold = guests, field trips, due dates, the recess, and the today line (`--theme-attention`). Never in the margin index: gold there read as "guest week" next to a gold Guest label, so the week in progress says "← this week" in words instead (4 December 2026). Light values are -650 tones (#1d55a3, #a3301f, #196e70, #7f5d24; the pictures keep the darker -700 inks), dark values pale tints. All pairs pass 5.2:1 WCAG and Lc 69 APCA in light, 6.9:1 and Lc 59 in dark. Session labels are bold: at 15 px the -700 tones were legible but read as grey, and bold plus one step brighter was the fix that added no chrome (a faint tint behind the word was the runner-up; coloured squares and underlines were rejected).
- **Measure:** the body is `max-width: 56em` with padding `5em 6em 4em`, so the text column is 44em, about 72 characters, anchored left. Phones (≤ 640 px) get `padding: 2.5em 1.25em 2em` and full width. We do not centre the column; see §6.
- **Links:** 1 px underline in the muted colour, offset 3 px; hover thickens to 2 px in the text colour. Keyboard focus inverts the link (paper on ink) so it survives forced-colours mode. The skip link is off-screen until focused.
- **Pictures:** the four-hands strip (660×96, column-wide) at the top of every page, portraits on Staff, all made by `scripts/dither.py` (Atkinson, one ink per panel, light and dark versions, 3× nearest-upscaled, `image-rendering: pixelated`). The only animation is the page transition: a 0.18 s stepped dither-in mask, disabled under reduced motion.

## 4. Layout and components

- `BaseLayout` = Head, Header (mark, title lines, nav line), `main`, Footer, plus the print script that opens every drawer before printing. `PageLayout` wraps the MDX pages (Assignments, Policies, Resources index) in `.prose`.
- **Header:** the strip (a link home on inner pages, a figure with alt text on the home page), "Introduction to Digital Humanities", the course codes line in grey, then `Schedule · Assignments · Policies · Resources · Staff`. The current page is underlined. The strip replaced a 96 px 2×2 mark and a tall home banner on 3 December 2026: one header everywhere, and the hands are no longer a thumbnail. Heights of 72, 96 and 120 were tried; at 72 the hands become texture, at 96 they are still hands.
- **Footer:** a short rule, then `[↗]: Email, GitHub, RSS`, the licence line, and the source line ("This page is a Markdown file: `src/…`", linked to GitHub; `sourceFor()` in `src/lib/url.ts`).
- **Schedule:** one `section.week` per week (`Week N · dates` in grey, the title in bold, the description, then the sessions). A session is `details.session` whose summary is a three-column grid: `▸` marker (2ch), date and type (24ch), title. The body lists Slides, Read, Prepare, notes and Due. The week in progress opens by default; the page script re-picks it at view time so a stale build stays right. Legend in the lede, and the weeks index line under it.
- **Tables** (Markdown, on Assignments and Policies): headings grey and left-aligned like `h2.label`, a hairline between rows (the muted ink at 45%), first lines level, 2ch between columns; no boxes, no shading. `PageLayout` gives each cell its column heading as `data-label` (`src/lib/table-labels.ts`, a string pass on the rendered page, because Astro 7's Markdown processor no longer runs rehype plugins without a further package): Date and Due cells keep to one line, and tables of four or more columns become label | value rows on phones (labels up to 4 characters).
- **Resources:** an index page with one row per list (`.rows`: name | its groups as grey links), and one page per list. Each list page has two index lines under the title ("Resources: Datasets · Tools · Tutorials" and "Groups: …"), an intro paragraph, then groups of `name | note` rows (`dl.rows.resources`, name column 22ch, note beside it; stacked on phones with the note indented 2ch). Notes are inline Markdown through `inline()`.
- **Reusable classes:** `.rows` (label | value grid, 2ch gap), `.muted`, `.small`, `.rail` (with `.here` for the entry the reader is on and `.now` for "← this week"), `.today`, `.due`, `.type-blue/red/teal/gold/none`, `.no-print`, `.prose`.

## 5. The right margin (screens ≥ 1200 px)

Decided 3 December 2026 from a mock of three treatments. The text column does not move; the margin, which is empty on wide screens, goes to work. Everything below is one CSS block each and vanishes below 1200 px and in print.

- **The rail.** The page's index line becomes a fixed list in the margin, drawn like the output of `tree`: `Weeks/` or `Groups/`, then `├── 1 · Foundations` … `└── 12 · Final presentations`. Week titles appear only here (`.t`), the inline line keeps numbers only. The entry the reader is on is underlined (`.here`): the one just clicked (or, on the schedule, the week of the session opened or reached with j/k), held until the reader scrolls; after that the section whose top last passed a line a third of the way down the window, and the last one at the end of the page. The week in progress, in term time only, ends in a grey "← this week" (`.now`). Below 1200 px nothing is marked. Logic in `src/lib/rail.ts`, shared by the schedule and the resources pages; a jump lands the heading level with the rail's top (`scroll-margin` = `--margin-top`). The branch glyph is an inline-block so the underline does not run under it. Class `.rail`, styles in `global.css`.
- **The box.** On the schedule, an open session's materials sit in a ruled box in the margin, below the rail, with the date and title cut into the top edge (a 1 px border in the muted colour, the title on a paper-coloured patch). One session is open at a time: the next one of the current week by default, the one just clicked otherwise; a click on a week in the index opens that week's session (the next one in the week in progress, else the first; on narrower screens all its sessions open inline). The week the reader is on (the underlined one: chosen, or scrolled to) opens in the rail into its sessions, drawn as a directory's files (`│   ├── Tue, Feb 23 · Inside the machine`; `.subs`, through the `onHere` hook of `rail.ts`); the session in the box has its line underlined (`.on`), and a click on such a line puts that session in the box. The box follows the week the reader is on (`follow()` in the schedule script): when that week changes, by scrolling, a click or j/k, the box shows its next session (else its first), unless one of its sessions is there already, so a choice within a week holds; after Escape the box stays closed until the next click. A page reloaded part-way down starts from the week in view (`release()` in `rail.ts`). The box keeps room below the rail for the tallest open week, so it stays put whichever week is open. (A box with the whole week, both sessions, was built and dropped on 4 December 2026: too full.) The materials come from one component, `SessionMaterials.astro`; the box styles are one block in `global.css`. Escape closes it. Long materials scroll inside the box, and "more ↓" is cut into the bottom edge until the end is reached. The page script sets `--panel-top` to just under the rail.
- **The today line.** A gold rule with the word "today", inserted by the script between the sessions of the week in progress; absent before term and in recess.
- **Keys** on the schedule: `j`/`k` move between sessions, Enter opens or closes the focused one, Escape closes, `?` shows a grey line that says so, fixed at the foot of the window under the text column. Invisible until used.
- **Rejected for the box:** a filled slab (fine, but reads as a code block), a dithered border (the browser would not draw it from a gradient; a hand-made one is not worth it).

## 6. Decisions and why

- **Left-anchored column, not centred.** It is the Twoism idiom and the document idiom: text where the eye starts, the same layout on every page, the margin as margin. Centring would look like every other site. Wide screens use the margin instead (§5).
- **Rows, not drawers, on the resources pages.** A name alone (Buzz, Fiji, Zeeschuimer) tells a student nothing; the note is the content, so it is visible. Pages got longer; the groups line and the rail pay for that. Drawers remain right for the schedule, where a dated row has a long body.
- **Groups follow the life of a project** on the Tools page (digitize, clean, encode, analyze, … publish, Princeton), and within a group point-and-click tools come first, code libraries last; a note says when something needs Python or R. On Tutorials, notes that begin with "In depth" are for the keen.
- **Notes are one or two sentences**, under about 200 characters, with links kept. Dates are stated when a resource is old but still right ("from 2012 and still the clearest short account").
- **Short labels** (`short:` per group) feed the groups line, the rail and the index; the full title stays on the page.
- **Index rows list groups only**, no "136 datasets:" prefix.
- **No "Miscellaneous"**: a group must say what is in it.
- **Everything free or free for students**, unless the note says otherwise; logins named where needed.
- **The site practises what the course teaches**: Markdown and Git are visible in the footer's source link.

## 7. Not on the table

Hover previews or tooltips (touch), a blinking cursor or typing animation, scroll effects, cards, icons, badges, a sidebar menu, a sticky header, tabs, filter buttons, a dark-mode toggle (the OS decides), a retro terminal skin, counts in front of content, plain photographs, new dependencies, client frameworks or UI libraries. Site search is the one open exception: Pagefind as a post-build step is on the to-do list if the resources pages ever need it.

## 8. The quality bar

- `npm run build` must pass with 0 errors and 0 warnings before anything is handed over.
- Look at every change at three widths: 375 (phone), 1440 (laptop) and about 2000 (wide), in the browser pane (`npm run dev`, launch config `astro`, base path `/IntroDH-Spring2027/`).
- Accessibility as of 2 December 2026: axe-core 0 violations on every page; contrast checked with WCAG and APCA; visible focus; skip link; keyboard reaches everything; reduced motion respected; print opens every drawer and hides navigation. Keep it that way.
- Mocks go in the session scratchpad, not the repository; a mock is served on a local port because the pane shows local files as static snapshots.

## 9. Open design items

- The home page intro and the Resources index intro are long for the idiom; trim when the prose is rewritten.
- Open Graph image: a generated text card now; a composite of the four panels (1200×630) would be better.
- Credit line for the HUM publicity photographs, if required, under the banner.
- Playlist and Acknowledgements pages dropped from the nav; can return as Markdown pages or footer links.
- A `t` key to jump to today was considered and left out; add only if students ask.
- The planning session may add session types or fields; the `SESSION_TYPES` enum and the hue mapping in `src/consts.ts` are the place, and each hue must keep its contrast pair.
