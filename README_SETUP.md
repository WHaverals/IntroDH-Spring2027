# Developer notes (not published)

Course website for **Introduction to Digital Humanities** (HUM 346 / ENG 256 / CDH 346), Princeton University, Spring 2027. Instructor: Wouter Haverals. Meetings: Tue/Thu 10:40 am–12:00 pm, room TBD, 15 seats, LA or QCR.

> `README.md` is the site's **home page** (it has `layout: home`), not documentation. Notes like these go here; this file and `CLAUDE.md` are excluded from the build in `_config.yml`.

## Origin

Scaffolded on 2026-11-23 from the Fall 2024 site (`~/gitrepos/IntroDH-Fall2024`, live at whaverals.github.io/IntroDH-Fall2024) with **all course content removed**. Kept: the Just the Class template (`_layouts/`, `_sass/`, `_includes/`), the deploy workflow, license, CC icons, instructor photo, and (temporarily) the Fall 2024 class logo. Not carried over: `_text/` class notes, `_data/`, Google site verification, playlist and acknowledgements pages.

Earlier editions for reference: `~/gitrepos/IntroDH2024` (Spring 2024) and `~/gitrepos/IntroDH-Fall2024` (Fall 2024).

## Stack

- Jekyll site using the **Just the Class** template on top of `just-the-docs` v0.6.1 (loaded with `remote_theme`, so the build needs internet access).
- Weekly content lives in `_modules/week-NN.md`. Each class session is a `<details class="session-summary">` block with a date, a label (`label-blue` Discussion / `label-red` Lab / `label-green` Present) and a title.
- Announcements: `_announcements/`. Staff: `_staffers/`. Pages: `about.md` (Objectives), `schedule.md`, `assignments.md`, `policies.md`, `resources.md` (+ `tools.md`, `datasets.md`, `tutorials.md`), `staff.md`.
- The spring recess banner is inserted after the module whose title contains "Week 6" (see `schedule.md`). If you rename weeks or move the break, update that condition.
- `baseurl` is `/IntroDH-Spring2027` and must match the GitHub repo name.

## Local preview

Uses Ruby **3.3** from the native Apple Silicon Homebrew (`/opt/homebrew`). Don't use the Intel Homebrew in `/usr/local`: it runs under Rosetta, has no ready-made packages and compiles everything from source (hours). Don't use Ruby 4 either: `github-pages` (via `commonmarker`) requires Ruby < 4.0. Your shell's default PATH is **not** changed, so Ruby 3.3 is called explicitly:

```bash
cd ~/gitrepos/IntroDH-Spring2027 && PATH=/opt/homebrew/opt/ruby@3.3/bin:$PATH bundle exec jekyll serve --livereload
```

Then open http://127.0.0.1:4000/IntroDH-Spring2027/

First time on a fresh machine or clone:

```bash
/opt/homebrew/bin/brew install ruby@3.3
```
```bash
cd ~/gitrepos/IntroDH-Spring2027 && PATH=/opt/homebrew/opt/ruby@3.3/bin:$PATH && gem install bundler && bundle config set --local path vendor/bundle && bundle install
```

Gems install into `vendor/bundle`; both `vendor/` and `Gemfile.lock` are gitignored.

Gemfile notes: it requires `github-pages >= 232`, because older versions pin `liquid 4.0.3`, which crashes on Ruby ≥ 3.2 with ``undefined method `tainted?'``. It also adds `csv`, `base64`, `bigdecimal`, `logger`, `ostruct` for newer Ruby versions. These only matter locally: GitHub builds the site with its own action.

## Deploy

- GitHub repo: `WHaverals/IntroDH-Spring2027` (public, created 2026-11-23).
- **Wouter always pushes himself. Tools/assistants never push, add remotes, or publish.**
- `.github/workflows/jekyll-gh-pages.yml` builds and deploys on every push to `main`. In the repo, set Settings → Pages → Source to **GitHub Actions**.
- Live URL: https://whaverals.github.io/IntroDH-Spring2027/

Connect the remote (once):

```bash
cd ~/gitrepos/IntroDH-Spring2027 && git remote add origin https://github.com/WHaverals/IntroDH-Spring2027.git
```

## To do

- [ ] Verify class dates in `_modules/` against the Spring 2027 academic calendar. The current dates are placeholders: first class Tue Jan 26, recess after week 6 (Mar 9/11 skipped), last class Apr 22.
- [ ] Course dates in `_includes/course-info.jsonld.html` (currently 2027-01-25 → 2027-05-15, also placeholders)
- [ ] Replace the class logo in `assets/favicon/` (still Fall 2024)
- [ ] Week titles and descriptions; session materials
- [ ] Course description (`README.md`), objectives (`about.md`), assignments, policies, resources
- [ ] Office hours in `_staffers/wouter.md`; room number once assigned
- [ ] Slack/Perusall links if used again (Fall 2024 used both)
- [ ] Optional: add a "Cite this course" section / Zenodo DOI like the earlier editions
- [ ] Add a Spring 2027 entry to the Teaching page of the personal site (`~/gitrepos/whaverals.github.io/content/teaching/index.md`)
