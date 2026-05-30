# agent-ops-sandbox

A throwaway project to **prove the Agent-Ops loop end to end** before rolling it
onto real repos. Tiny TS service (`/api/healthz`, `/api/streak`) with the full
ops layer: CI gate, auto-issue-on-break, AI review, label protocol.

## Quick start
```bash
pnpm install
pnpm test          # 8 tests, the CI gate
pnpm dev           # server on :3000
curl localhost:3000/api/streak?completed=2026-05-30,2026-05-29&today=2026-05-30
```

## What this proves (the test plan)

Run these in order once the repo is on GitHub to verify each loop works:

1. **CI gates PRs.** Open a PR → CI runs lint/typecheck/test/build → branch
   protection blocks merge until green.
2. **AI review fires.** CodeRabbit + Claude comment on the PR diff.
3. **Auto-issue on break.** Push a deliberately failing test to `main` (or merge
   one) → CI fails → an `agent:ready from:ci` issue is auto-filed. Push the same
   break again → it comments on the existing issue instead of duplicating
   (fingerprint dedupe).
4. **Agent drains the queue.** Comment `@claude fix this` on an `agent:ready`
   issue (or run local Claude) → it branches `agent/<n>-slug`, writes a failing
   regression test first, fixes, opens a PR `Closes #N`, stops at your merge gate.
5. **Seed bug.** `docs/SEED_BUG.md` describes a planted bug to file as the first
   issue and watch the full loop resolve it.

## One-time GitHub setup
```bash
bash scripts/labels.sh                          # canonical labels
gh secret set ANTHROPIC_API_KEY                  # for the Claude review action
# Install the CodeRabbit GitHub App on the org/account (review layer 1)
# Enable branch protection on main: require CI + 1 review
```
