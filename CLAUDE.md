# IntroDH Spring 2027 course site

Read `README_SETUP.md` first: it covers the stack, local preview (Ruby 3.3 at /opt/homebrew/opt/ruby@3.3/bin), deploy and the open to-do list.

Rules:
- **Never `git push`, add remotes, or publish to GitHub.** The user always pushes. Local commits are fine; then give the user the push command.
- `README.md` is the site's home page (published), not documentation. Put dev notes in `README_SETUP.md`.
- Keep the structure of the Just the Class template; for content patterns (session `<details>` blocks, labels), see the previous edition at `~/gitrepos/IntroDH-Fall2024/_modules/`.
- Preview: `PATH=/opt/homebrew/opt/ruby@3.3/bin:$PATH bundle exec jekyll serve --livereload` → http://127.0.0.1:4000/IntroDH-Spring2027/
