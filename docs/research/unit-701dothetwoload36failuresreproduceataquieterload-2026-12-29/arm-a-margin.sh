#!/bin/bash
# unit-701 arm A, leg 1 — full `npm test` at this fire's load.
#
# Registered in PREREG.md before this file ran. P1 reads file B's cells, P2 reads
# file A's. Clock and load are captured IN THE SAME COMMAND as the figures, per
# CLAUDE.md, rather than typed from a reading taken elsewhere.
#
# Writes captures/leg1-full-npm-test.txt. Exits with npm test's own rc so a
# non-zero cannot be lost.
set -u
cd "$(dirname "$0")/../../.." || exit 9
OUT="docs/research/unit-701dothetwoload36failuresreproduceataquieterload-2026-12-29/captures/leg1-full-npm-test.txt"
mkdir -p "$(dirname "$OUT")"
{
  echo "=== unit-701 leg 1: full npm test ==="
  echo "clock-open: $(TZ=America/Los_Angeles date)"
  echo "load-open:  $(uptime)"
  echo "HEAD:       $(git rev-parse HEAD)"
  echo "tree-dirty: $(git status --porcelain -- packages | wc -l | tr -d ' ') file(s) under packages/"
  echo
} > "$OUT"
npm test >> "$OUT" 2>&1
RC=$?
{
  echo
  echo "npm-test-rc: $RC"
  echo "clock-close: $(TZ=America/Los_Angeles date)"
  echo "load-close:  $(uptime)"
} >> "$OUT"
exit $RC
