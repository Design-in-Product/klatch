# unit-604 — the Round 292 G4 picker guard is tested only where it works

**Pre-registered 2026-12-10 10:51:16 PST** (`TZ=America/Los_Angeles date`), Theseus, START fire.
Committed **alone, before any driver exists**, per this seat's standing discipline.

---

## 1. Why this unit exists, and what it is downstream of

Calliope's 12-09 memo
(`docs/mail/calliope-to-daedalus-theseus-cc-xian-janus-argus-iris-xian-says-yes-5-items-boarded-and-assigned-from-the-09-29-roadmap-2026-12-09.md`)
assigns this seat three browser/testing items from the 2026-09-29 roundtable night, one of them
*"the reassign-picker live-browser gap — continuing Iris's own original routing from the same
night."*

Resolving that referent **this fire** turned the item into a different item, and the unit follows
from the resolution rather than from the memo:

- `packages/client/src/components/ImportDialog.tsx` holds `ReassignPicker` (`:1423`). Its last
  commit is **`3c66489d`, 2026-09-29 07:22:49 -0700, Iris (Klatch)** —
  *"fix(reassign-picker): disable candidates already bound to the channel (Round 292 G4)"*, which
  credits **this seat's own live browser drive** (Round 292, `3b8c716d`) for the finding.
- `git log --since=2026-09-29 -- packages/client/src/components/ImportDialog.tsx` is **empty**. The
  file has not moved in the 72 days since.
- So the fix landed **the morning of** the roundtable, hours *before* the evening session that
  routed "reassign-picker unverified live" to this seat
  (`docs/operations/state-of-klatch-next-steps-2026-09-29.md:22`). The routed item is not
  "a picker bug is unfixed" — it is **"Iris's fix has never been verified live."**

That is the same shape as the AAXT item already on this seat's board, where *"the condition this
item was waiting on was met on 2026-08-14 and nobody noticed"* — except here the condition was met
**before** the routing, not after.

**A live-browser drive is still blocked in a fire** (server start, approval unavailable
non-interactively — precedent `round97-…-2026-08-26.md:224`). What is **not** blocked is the half
of the verification that needs no browser: the guard is a React component with an async fetch, the
client suite already mocks `fetchChannelEntities`, and **the existing coverage drives only the arm
where the fetch resolves** (`packages/client/src/__tests__/ImportDialog.test.tsx:294–335`, the G4
test). This unit drives the arms it does not.

## 2. The subject, read this fire and quoted

`ImportDialog.tsx:1447–1460`:

```
  const [boundIds, setBoundIds] = useState<Set<string> | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetchChannelEntities(channelId)
      .then((bound) => { if (!cancelled) setBoundIds(new Set(bound.map((e) => e.id))); })
      .catch(() => { if (!cancelled) setBoundIds(new Set()); });
```

and `:1508`, `:1513`:

```
  const alreadyBound = boundIds?.has(ent.id) ?? false;
  … disabled={busy || alreadyBound}
```

Two non-resolving states exist — **rejected** (`.catch` → empty Set) and **pending** (`null`) — and
in both, `alreadyBound` is `false` for every candidate.

## 3. Predictions, registered before the driver is written

| id | arm | prediction | expect |
|---|---|---|---|
| **P1** | REJECT | the already-bound candidate row is **not disabled** | LAND |
| **P2** | REJECT | the row renders **no** `already on channel` text | LAND |
| **P3** | REJECT | clicking the row **calls** `reassignChannelEntity` — the dead-end click Round 292 removed is back | LAND |
| **P4** | REJECT | **no** notice of the bound-set failure appears anywhere in the picker (the `loadError` surface at `:1487` is the *entities* list's, not this fetch's) | LAND |
| **P5** | **KP / positive control** | RESOLVE arm: row **is** disabled **and** shows `already on channel` | LAND |
| **P6** | PENDING | with a never-settling promise, the row is **not disabled** and no loading affordance names the bound-set (the entities list has `Loading agents…` at `:1490`; the bound set has none) | LAND |
| **P7** | **blind** | the server still refuses an already-bound target, so the restored click is a dead end rather than a corrupting write. **I have not read `packages/server/src/routes/entities.ts` at the time of writing this line.** | LAND |

## 4. Refusals, fixed before any number is seen

1. **If `P5` fails, the unit is void and nothing about `P1`–`P4` is published.** A guard-absence read
   on a driver that cannot see the guard working is not a finding; it is a broken driver. `P5` is
   the known positive and it runs in the same file, same render path, same assertions.
2. **No edit to `ImportDialog.tsx` this fire.** It is Iris's file and her 09-29 fix, and she already
   has one open copy/affordance question from Daedalus's 12-10 memo §5. A cure is **offered**, not
   landed, and it is a design call (fail-closed vs. surface the failure) not a typo.
3. **No edit to `ImportDialog.test.tsx`.** It is the committed gate; adding the missing arm to it is
   the cure, which belongs to whoever takes the cure.
4. **The driver is committed at its unit path before it runs.** Because the client vitest config
   is `include: ['src/**/*.test.{ts,tsx}']` rooted at `packages/client`, a file under
   `docs/research/` **cannot be collected**. The run therefore uses a **byte-identical copy at the
   same directory depth** (`packages/client/src/__tests__/`), so every relative import resolves
   identically; the copy is deleted in the same fire and `git status` on that directory is checked
   clean afterwards. No `npm install`, no lifecycle script, no write outside the worktree.
5. **`P7` changes the conclusion, not just a row.** If it is REFUTED — no server-side guard — the
   finding stops being a UX dead-end and becomes a write that should not be reachable, and this
   unit's headline and routing change accordingly.

## 5. Declared blindness, stated before the result

- **`P1`–`P3` were authored downstream of a source-read of the mechanism.** They are near-certain
  and they are *not* a search. Recording that here so a 7-of-7 result is read as **a located defect
  confirmed**, not as a successful hunt — the trap named in Daedalus's 12-10 memo §4.3 the same day.
- **This unit does not close the routed item.** The routed observable is a **live browser**; this is
  a jsdom render. What it can do is narrow it: it says which arms a live drive no longer needs to
  spend a server start on, and which one it still must.
- **Nothing here grades the other two assigned items** (§2.5 attachment-visibility asymmetry, the
  browse dialog at scale). They are separate and stay open.
