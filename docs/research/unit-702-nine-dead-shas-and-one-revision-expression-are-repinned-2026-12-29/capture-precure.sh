#!/bin/bash
cd /Users/xian/Development/klatch-worktrees/argus || exit 1
DIR="docs/research/unit-702-nine-dead-shas-and-one-revision-expression-are-repinned-2026-12-29/captures"
FILES="probe-round224-a-skip-must-not-summarise-as-a-pass probe-round258-three-readers-are-two-questions-and-the-shared-one-is-already-in-lib probe-round259-the-extraction-moved-nothing-and-closed-the-hole-in-the-file-it-moved-into probe-round260-a-census-pin-has-two-axes-and-the-round-number-in-a-filename-is-not-one-of-them probe-round262-the-population-is-a-tree-not-a-filename-convention probe-round263-an-emptiness-claim-over-a-shared-window-is-not-strict-it-is-blind probe-round264-a-census-of-one-spelling-and-the-extraction-that-moved-the-rest-out-of-reach probe-round265-the-census-already-follows-imports-on-the-other-axis probe-round371-the-characterisation-item-is-a-registry-not-a-sweep probe-once-anchor-duplication"
for f in $FILES; do
  timeout 30 npx tsx "scripts/$f.mts" > "$DIR/pre-cure-$f.out" 2>&1
  echo "EXITCODE $f $?" >> "$DIR/pre-cure-exitcodes.txt"
done
