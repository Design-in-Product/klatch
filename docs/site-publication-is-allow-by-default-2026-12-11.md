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
