# CLAUDE.md : BMAI-PAGE, the course website of CAS BMAI FS27 (PUBLIC)

`https://github.com/eth-bmai-fs27/BMAI-PAGE`, branch `main`, live at https://eth-bmai-fs27.github.io/BMAI-PAGE/ .
Set up on 2026-12-25 from the code of the site of autumn 2026 (`eth-bmai-hs26/BMAI-PAGE`, commit `f5a9dba`), without its
materials. What is where, the commands and the steps for the next semester: `README.md`.

- This repository is PUBLIC, so this file is world-readable: no internal notes, no address of the master spreadsheet, no
  personal data.
- All content is one typed array, `src/data/weekends.ts`. Several sessions edit it: `git pull` and `git diff` first, commit
  with explicit paths.
- Dates, hours and rooms come from the ETH course catalogue (273-0003-00L), the sessions from the Syllabus tab of the
  master spreadsheet. A change of the agenda goes into both the spreadsheet and the site.
- The site links exercises only, never a solution. Solutions lie in the public exercise repositories, listed in their
  `SOLUTIONS.md`.
- Everything in `public/` except `favicon.svg` is a copy. The original is changed and committed in its repository, then
  `bash scripts/copy-materials.sh copy <name>` is run and the copies are committed. `<name>` picks the lines of its table;
  without it every line is copied, also what somebody else has committed and not finished.
- Publish in one go: `git status --short` is empty here and in the exercise repository, `git pull --rebase`, then copy,
  edit, `npm run build`, commit, push. A change that is already there belongs to somebody who is publishing.
- One chip per visualization, in the `links` of the row of its topic, in every weekend: not again on the CX row of its
  notebook, in the list of exercises or under Materials (Carlos, 30 December 2026: "Only one chip per visualization"). A
  live coding session inside a page is the material of its row, like a notebook, and has a chip to its own place.
- A weekend with coding exercises to open gets `exercises` in `weekends.ts`: coloured chips on the schedule rows of the same
  `time`, and the list from easy to hard below. `reference` is a worked example notebook; the build fails on a visualization. An
  empty list gives only the coloured chips and the "Details" buttons, which show the descriptions of the links.
- After a push: `bash scripts/copy-materials.sh live <name>`, and the changed page opened in a browser.
- No semester name in the components: `src/data/course.ts` has it.

## Maintenance contract

- This file says how the site works, updated in the same commit as the change.
- Every subdirectory with work of its own carries its own CLAUDE.md with this same contract, including this rule.
- Concrete: real file names, identifiers, commands.
