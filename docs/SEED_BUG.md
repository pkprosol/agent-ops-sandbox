# Seed task — file this as the first issue to exercise the loop

A clean, real unit of work that never red-mains. File it, then drive it through
the loop (locally or via `@claude`) to watch claim → test-first → PR → review → merge.

---

**Title:** Add `/api/level` endpoint

**Labels:** `type:feature`, `agent:ready`

## Problem
We expose `/api/streak` but there's no way to ask "what level is N days?"
directly. Add `GET /api/level?days=N` returning `{ days, level }`.

## Acceptance criteria
- [ ] `GET /api/level?days=10` → `{ "days": 10, "level": "strong" }`
- [ ] Invalid/negative/non-integer `days` → 400 with a clear error (loud failure)
- [ ] Regression test added in `src/server.test.ts` covering both cases

## For the agent
- Entry points: `src/server.ts` (add a branch), reuse `classifyStreak`
- Out of scope: don't touch `src/streak.ts` logic
- Definition of done: PR green on CI, `Closes #N`

---

### Alternate demo — prove the auto-issue loop
On a scratch branch, change one assertion in `src/streak.test.ts` to a wrong
value and merge to `main` (or push). CI fails → an `agent:ready from:ci` issue
is auto-filed. Push the same break again → it comments instead of duplicating.
Then fix it and watch the issue get closed by the PR.
