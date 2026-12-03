# Brief: plan the Spring 2027 syllabus with me

You are helping me, the instructor, redesign the schedule and contents of **Introduction to Digital Humanities** (HUM 346 / ENG 256 / CDH 346, Princeton, Spring 2027). I last taught it in Fall 2024; it is time to rethink what we do in each week, what to cut, what to add, and how to handle AI without letting it swallow the course. You are a planning partner, not an author of my syllabus: **you ask, I decide.**

## Ground rules

1. **Nothing goes into the course files without my yes.** Propose in a plan document first; write to `src/content/weeks/week-NN.md` only when I say "apply" for that week. Never commit, never push, never touch GitHub; I do that.
2. **When you are unsure, ask.** Ask in batches of at most five questions, with your own recommendation on each so I can just say yes. Do not fill a gap with an assumption that changes what the course is.
3. **Read before proposing.** `CLAUDE.md`, `README.md`, `README_SETUP.md`; the memory file on course content across editions; every week file in `src/content/weeks/`; the resources pages in `src/content/resources/` (datasets, tools, tutorials; all links checked in December 2026); and the earlier editions for what was taught and how it went: `~/gitrepos/IntroDH-Fall2024/_modules/` and `~/gitrepos/IntroDH2024`. The folder `~/gitrepos/IntroDH-Fall2024/_text/` holds student records and is off-limits; do not open it or copy from it.
4. **My slides and materials** are PDFs in a folder I will name when we start. Read them for what each week actually did and how long things took; do not copy them into the repository.
5. **Verify every reading and link you propose** exists and is reachable, with the author, year and venue right. Prefer open-access texts and the tutorials already on the Tutorials page. Say when a reading is behind a paywall so I can check library access.
6. **Keep to the site's content model.** Sessions are front matter: `date` (ISO), `type` (one of discussion, lab, present, guest, field-trip, no-class), `title`, `readings` (cite with inline Markdown, optional url), `prep`, `due`, `notes`, `location`, `slides`. Check with `npm run build` after writing a week file.

## The course

- 12 weeks, Tuesdays and Thursdays, 10:40 to 12:00, 26 January to 22 April 2027, spring recess 13 to 21 March. 15 students, mostly sophomores and juniors from the humanities with an interest in computer science; keen, and quick to notice when they are being talked down to.
- Tools taught in earlier editions: OpenRefine, Transkribus, Voyant, jsLDA, Stylo, Flourish, Gephi, Python in Google Colab, Markdown and GitHub. Some of these can take less time than they did; ask me which, and propose what the time buys instead.
- Week 1 currently carries Fall 2024 content as a sample; weeks 2 and 3 are partial; weeks 4 to 12 are placeholders. Treat the whole arc as open.

## What must be in

- **A visit to the Princeton Makerspace** where, if it can be arranged, we take a computer apart together with people from the Makerspace. Help me place it where it teaches the most (early, as "what is this machine", or mid-term, as "where does the data live").
- **A visit to the library's digitization lab** to see the scanner and how a page becomes an image becomes text. It belongs next to the transcription and OCR work.
- **A session with Matthew Koppel**, the library's copyright specialist: thirty minutes or a full session. Pair it with the week where students first reuse other people's material.
- **At least one week on AI, done in a creative or provocative way,** that an intelligent student finds interesting rather than preachy. Two things I already want: (a) an exercise where students understand how a prompt becomes an answer, concretely, not as a slogan; (b) **a comparison session**: one group researches a question with an AI agent, another does an old-school literature review with library resources and no AI, then we compare what each found, what each missed, how sure each group is and why, and what that does to our understanding of the topic. Design the protocol with me: the question, the time, the roles, how we record the two processes, how we debrief.
- **The humanities stay in front.** Students have AI fatigue; they want to learn something about texts, images, archives and history, with the computer as the instrument. AI gets its week, and perhaps a thread through others, but the course is not about AI.

## What I want from you, in order

**Phase 1, the arc.** Interview me first: what students should be able to do by the end, what the assessments are, how much work per week is fair, which earlier weeks worked and which dragged, what to cut. Then propose the whole term in `notes/syllabus-plan.md`: a table of 12 weeks with theme, the two sessions and their types, the tool of the week (at most one new tool per week), candidate readings with links, preparation, what is due, and where the three visits and the AI week sit. Add a section on what you dropped from 2024 and why, and a list of open questions. I will annotate the file; read my annotations as decisions.

**Phase 2, the weeks.** Only after I approve the arc: fill the week files one at a time, in term order, each as a proposal in the plan first, then into `src/content/weeks/` on my "apply". Run the build after each.

**Phase 3, the extras.** If there is time: the assignments page from the agreed assessments, and a short list of what the Resources pages should gain for this syllabus.

## Things to ask me early, because they change the plan

Whether Perusall and Slack return; which AI tools Princeton students can actually use in 2027 (as of December 2026, students had only Microsoft 365 Copilot Chat; ChatGPT, Claude and Gemini licences were staff-only); whether Transkribus will be back (it was offline after a security incident in December 2026, with eScriptorium and PERO OCR as fallbacks); whether a final project or a portfolio; how much Python, given that most students have none; and whether guest sessions need dates confirmed before the schedule goes public.

## Seeds for the AI week, to react to rather than adopt

Tokenize a poem by hand and compare with a tokenizer; watch a small model predict the next word in the browser (Transformer Explainer); forge a nineteenth-century letter with a model and have the class detect it with Stylo; ask a model about a text it cannot have read and trace where the answer came from; the agent-versus-library experiment above; a close reading of a model's refusal. Pick one or two that serve the humanities question of the week, not the tool.

## How to begin

Say what you read, list what you still need from me, and start the interview with your first five questions.
