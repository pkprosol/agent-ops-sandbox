# agent-ops-sandbox

Throwaway project for proving the **Agent-Ops** loop end to end before rolling it
onto real repos (graceworks, Kept). Mirrors the graceworks stack on purpose:
pnpm + vitest + TypeScript + Node 22, with an `/api/healthz` endpoint.

## Commands
- `pnpm install` — install
- `pnpm test` — vitest (the CI gate)
- `pnpm lint && pnpm typecheck && pnpm build` — rest of the gate
- `pnpm dev` — run the server on :3000

## Agent-Ops protocol (how to work in this repo)

- All work traces to a GitHub Issue. PRs say `Closes #N`.
- Pick up work ONLY from issues labeled `agent:ready` and NOT
  `agent:claimed` / `needs-human` / `agent:no-auto`. Order by `sev:`.
- To claim: add `agent:claimed`, comment with the branch name + your run link.
- Branch `agent/<issue#>-<slug>`. Write the failing regression test FIRST.
- Open a PR, flip the issue to `agent:pr-open`. Address AI-review comments and
  red CI in the same PR until green. Do NOT self-merge — stop at human review.
- Stuck (ambiguous, needs a credential/decision)? Flip to `needs-human` with a
  one-paragraph "tried X, need decision Y". Never abandon `agent:claimed`.
- Errors must be loud: no swallowed exceptions, no green lies.

## Conservative autonomy (sandbox + graceworks default)
- Agents auto-touch only `type:chore` and `type:flaky`. Everything else is
  human-initiated (you, or `@claude` on an issue).
- Human merge gate always. Max 3 open agent PRs. Hard stop after 2 failed CI loops.
