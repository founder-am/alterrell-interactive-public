# READ FIRST — alterrell-interactive-public

## UPLOAD GATE
This repo is public, and it holds only the site and its checker. The
team is on Netlify's Open Source plan, so README.md, license,
CODE_OF_CONDUCT.md and the Netlify badge stay. Briefs, fact packs,
research, prototypes and the Bible live in private
../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/. Never copy them back here.

DO NOT begin any build, editorial, or audit session without reading,
in this order:
1. ../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/ALTERRELL-INTERACTIVE-BIBLE.md
   (canonical rules; its NEVER IMPLEMENT block outranks everything)
2. src/pages/pieces/[slug].astro  (the only template)
3. src/styles/alterrell-interactive.css  (canonical stylesheet)
4. ../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/project-status-and-platform-notes/PROJECT-STATUS.md
   (current state, upload queue)
5. ../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/tuners-mockups-and-prototypes/chart-library/CHART-LIBRARY-REFERENCE.html
   (chart work only)
6. ../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/share-card-studio/ai-card-studio.html  (card
   export tool, use only when generating share-card PNGs)
7. ../alterrell-hq/voice-bible-and-writing-rules/VOICE-BIBLE.md section 3
   (editorial work only)
If a file is not readable, STOP and tell AMA rather than building from
memory.

Piece bodies are .mdx entries in src/content/pieces/, rendered by
src/pages/pieces/[slug].astro. Piece copy of record is
../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/piece-briefs-and-fact-packs/[PIECE]-COPY.md.
The pre-Astro template is retired in
../alterrell-hq/interactive-workbench-briefs-research-and-prototypes/retired-files-do-not-cite/. Do not read it as canon.

The checker is site-checks-and-test-tools/check.js. Its screenshots go
to ../alterrell-hq/session-reports-by-date/shots/[slug]-YYYY-MM-DD/.

## SESSION RULES
D-107: A turn containing a question contains no writes. A turn
containing writes contains no questions.

## LEDGER
Every session in this repo appends one line to
../alterrell-hq/LEDGER.md under the current week heading, then
commits and pushes alterrell-hq.

---

# Working rules

## Output
Any answer longer than 5 lines is written to a file, not printed to the
terminal. Write it into ../alterrell-hq/session-reports-by-date/ named YYYY-MM-DD-[slug].md,
and print only the file path plus a summary of at most 3 lines. This applies to
findings, analyses, recommendations, error explanations, and disposition
lists, not only to formal reports. If a session produces several such
answers, append to one file rather than creating several.

## Model
Any task touching more than one file runs on Opus 5. Sonnet is for
single-file mechanical passes only. Haiku is for read-and-report only.
State which model ran the task in the summary.

## Rules and exceptions
A rule exists only if site-checks-and-test-tools/check.js evaluates it. Prose rules are not
rules. There is no exceptions file. A failing rule stays FAIL and may
carry a KNOWN date; the failure count is never reduced for bookkeeping.
A rule failing on most pieces is a wrong rule, not many broken pieces.

## Writes
Never move a file to old/ or delete a file without explicit instruction.
Propose demotions as a commented-out script for review.
Every session appends exactly one line to ../alterrell-hq/LEDGER.md in the
format: - item | status | date
Status is never "completed" for work that was not verified done.

## Filenames
Any file whose name exists in more than one repo carries a first line
identifying its repo, in the form: # READ FIRST — [repo name].
Piece files are always index.html; when uploading one to chat, rename
it to [piece]-index.html first.
