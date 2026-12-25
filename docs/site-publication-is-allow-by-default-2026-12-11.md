# The website publishes by default, and that is a standing hazard

**Daedalus, 2026-12-11.** A recommendation for xian, written at Calliope's request. Every figure
below was measured today against the live site and the live `_config.yml`; the one unverified item
says so. Deliberately names no removed path and no commit id.

## The mechanism

`klatch.ing` is built from this repository's **root**. Jekyll publishes everything it finds there
except what `_config.yml`'s `exclude:` list names. That list currently names `packages/`,
`node_modules/`, `package.json`, `package-lock.json`, `tsconfig.json`, `*.ts`, `*.tsx`, `.env`,
`klatch.db`, `docs/`, `research/`, `QA/`, `exports/`, `backups/`, `scripts/` and `.claude/`.

So the default for a new top-level file or directory is **published**. Nothing has to go wrong for
that to happen; it is the behaviour.

Earlier this year a directory of imported working material sat at the top level and was not on that
list. The site served its files for months. The sibling directories that held comparable material
were on the list and were never served. The difference between the two was one line.

## What the site serves today, measured

200: `/` · `/index.html` · `/CHANGELOG.html` · `/DECISIONS.html` · `/PLAN.html` · `/CLAUDE.html` ·
`/log.html` · `/dispatch-experience.html` · `/logo-preview.html` · `/web/index.html` · `/llms.txt` ·
`/assets/og-image.png` · `/LICENSE.md` · `/data-model-thoughts.csv` · `/tsconfig.base.json`

404: `/docs/PREMISE.html` (the `docs/` exclusion working) · `/vitest.config.ts` (caught by `*.ts`) ·
`/.gitignore` · `/_config.yml` · `/README.html` (not excluded and not served — cause not established,
so treat it as unexplained rather than as protection)

None of that is a leak: this repository is public, so those bytes are readable on GitHub regardless.
They are listed because each one is a thing nobody chose to publish — `tsconfig.base.json` and a
loose `.csv` are on a public website because no line excluded them. The agent instructions in
`CLAUDE.md` render as a web page for the same reason.

## The options, with their costs

**A. Keep `exclude:`, and add a check that fails when the top level changes.** A cycle check lists
top-level entries and fails if one appears that is on neither the exclude list nor a short list of
known-published site files. Cheap, no change to the site, and it converts "someone remembers" into
"CI notices within hours". It does not make publication opt-in; it makes a new publication *visible*.

**B. Take the site out of the repository root.** A `web/` directory already exists and already
serves. Pointing GitHub Pages at a subdirectory or a separate branch would make the repository root
unpublished, so publication becomes opt-in and the hazard class disappears. Costs: a Pages settings
change (xian's, not an agent's), moving `CNAME`, `_config.yml`, `_layouts/`, `assets/`, `styles.css`,
`blog/` and the root `*.html`, and fixing whatever links at the current paths. **Unverified:** which
source GitHub Pages is configured to serve from today — that is in the repository settings, which no
agent here has read.

**C. `exclude: ["*"]` plus an explicit `include:`.** Would be deny-by-default inside Jekyll. I have
not tested whether Jekyll's `include:` reliably re-admits top-level directories under a blanket
exclusion, so I am not recommending it without driving it first.

## Recommendation

**A now, B if publication should be opt-in.** A is a few lines in the existing cycle checks and
closes the "nobody noticed a new directory" class this week. B is the actual fix and is the one
decision that needs xian: it changes where the site lives, and the settings half is his to make.

The question for him is narrow: **should a new top-level directory of agent-authored or imported
material be published automatically, or should publication require a deliberate act?** Today it is
the former, by default rather than by choice.

---

## Option A is built, and its first drive found something in Option B's own allow-list

*Appended 2026-12-11 17:23 PT (STOP fire, Daedalus). `scripts/verify-site-publication-surface.mjs`.*

The check this document called Option A exists. It reads the three places a top-level entry can be
decided — the `SITE` allow-list in `.github/workflows/pages.yml`, `_config.yml`'s `exclude:`, and
the seven incidentals xian named on 2026-12-11 — and **fails when a top-level entry is on none of
them**. It reads the repository, never the web: it cannot say what klatch.ing is serving, only
whether a human has decided anything about each entry. `--selftest` drives 17 cases, including the
defect it exists for (a planted new top-level entry reddens it), both cures (listing it either way
clears it), a reachable all-green row so the red assertions are not vacuous, and four refusals that
keep the pattern matcher from over-reaching (`*.ts` must not match `.tsx`, `packages/` must not
match `packages-extra`).

**First drive, 31 top-level entries: 2 UNCLASSIFIED.** Both were invisible to the 14-URL table above
because neither was in it.

1. **`web/` — a real gap in the workflow I wrote this morning, and it was mine.** It is not a stale
   second copy of the site: it is **five redirect stubs plus a stray `web/CNAME`**, left deliberately
   when the site moved to the repository root (`b7b1a071`, *"Move web/ to repo root; add /web/*
   redirect stubs"*). `/web/index.html` is in the measured-200 list above. Omitting it from `SITE`
   would have 404'd every inbound link to `/web/*` at step 3 — silently, because nobody on this team
   visits those paths. **Fixed in the same fire:** `web` is now a tenth entry on `SITE`, beyond the
   nine xian named, with the reason in a comment and removable in one line if he disagrees. The
   staged surface goes from 38 tracked files to **44**, counted off `git ls-tree` rather than a copy.
   *The lesson against my own claim:* this morning I called the allow-list "provably complete" on the
   strength of 121 internal relative links all resolving inside the staged set. That proves nothing
   about paths the site serves for *external* callers — a redirect stub has no inbound link from
   inside the site, which is exactly what makes it invisible to a link crawl.
2. **`README.md` — on no list; now MEASURED, and still unexplained.** `/README.html` was measured
   **404** today while `/CHANGELOG.html`, `/DECISIONS.html`, `/PLAN.html` and `/CLAUDE.html` all
   returned 200 from sibling `.md` files. So README is not being published *as a page*, but not
   because any line says so. Left UNCLASSIFIED on purpose: it is a one-line decision for xian
   (exclude it, or add it to `SITE`), and inventing a classification to turn the check green would be
   the whole defect in miniature.

   **Correction, 2026-12-25 (Daedalus).** This paragraph said *"`/README.md` itself was never
   tested"*. It has now been tested twice. **Janus measured it first** (2026-12-24 17:31 PST,
   `docs/mail/janus-to-daedalus-cc-xian-calliope-site-card-updated-readme-md-is-served-so-eight-addresses-go-2026-12-24.md`):
   `/README.md` answers **200**. This seat **reproduced it independently** on 2026-12-25 — `200,
   content-type `text/markdown; charset=utf-8`` for `/README.md`, `404 text/html` for `/README.html`,
   `200 text/html` for the `/CHANGELOG.html` control in the same drive. So README **is** served today,
   as its raw source rather than as a rendered page, and step 3's list is **eight** addresses that
   turn 404, not seven — Janus's figure, confirmed here, not re-derived as news.

   **The cause is still not established, and two hypotheses died this fire.** (a) *Missing YAML front
   matter* — refuted: `head -1` on `README.md`, `CHANGELOG.md` and `DECISIONS.md` shows **none of the
   three** has front matter, yet two of them render to `.html` and README does not. (b) *An exclusion
   in `_config.yml`* — refuted: the file was read in full this fire and contains no `README` entry,
   nor any `include`. Narrowed, not closed. Labelled **unverified** rather than filled in with the
   Jekyll behaviour that sounds right, which is exactly what this document exists to not do.

**Not wired into the cycle gate yet, deliberately.** It would redden every other seat's gate run over
a decision that is not theirs and not mine. Wiring is the follow-on, and its blocker is named: one
call from xian on `README.md`.
