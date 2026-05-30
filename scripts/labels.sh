#!/usr/bin/env bash
# Idempotent: creates the canonical Agent-Ops label set in the current repo.
# Usage: gh repo must be set; run `bash scripts/labels.sh`.
set -euo pipefail

label() { gh label create "$1" --color "$2" --description "$3" --force; }

label "type:bug"      d73a4a "Something is broken"
label "type:feature"  0e8a16 "New capability"
label "type:chore"    c5def5 "Maintenance / deps"
label "type:security" b60205 "Security issue — human only"
label "type:flaky"    fbca04 "Flaky test"

label "from:ci"     5319e7 "Filed by CI"
label "from:render" 5319e7 "Filed from Render/runtime"
label "from:review" 5319e7 "Filed by AI review"
label "from:agent"  5319e7 "Opened by an agent"

label "agent:ready"   0e8a16 "Specced enough for an agent to start"
label "agent:claimed" fbca04 "An agent has started"
label "agent:pr-open" 1d76db "A PR is open and linked"
label "agent:no-auto" 000000 "Automation must never touch this"
label "needs-human"   e99695 "Blocked on a human decision"
label "blocked"       999999 "Blocked on external dependency"

label "sev:1" b60205 "Prod down / data loss"
label "sev:2" d93f0b "Broken feature"
label "sev:3" fbca04 "Degraded"
label "sev:4" c5def5 "Cosmetic"

echo "Labels applied."
