# Final Review and Finish

Part of superpowers:subagent-driven-development. Every task in the plan is
complete.

### The plan's closing sections

Finish the plan's own closing sections.
The last task's brief ends at the first plan-level heading after that task
(`task-brief` names it on stderr when it stops), so nothing from that heading
to the end of the plan was in any task brief. Read those sections in the plan
and run every check they name, comparing each `Expected:` line (dispatching a
fix subagent if a check fails) before plan-level verification. Notes the
author wrote about writing or handing off the plan (self-review, execution
handoff) are not steps.

### Plan-level verification

Next, run
`bash ../../verification-before-completion/scripts/verify-levels PLAN_FILE`
by its absolute path, from the working tree you're executing in, with
everything committed. It runs the plan's format, lint, typecheck, build,
unit, integration, e2e, and sonar commands in that order, requires fresh e2e
evidence, and writes
`docs/superpowers/evidence/<plan-basename>/verify.txt`.
superpowers:verification-before-completion says how to read it. A non-zero
exit means the plan is not complete: dispatch a fixer for the cause, then
run it again. The fixer fixes the finding in the code; it does not suppress
it (`eslint-disable`, `@ts-ignore`, `NOSONAR`, a loosened config). Do not
weaken the plan's Test Strategy or Quality Gates lines to make it pass;
editing a run command or turning a level into `none — <reason>` is a ruling,
ledgered like any other.

### Final review

The final whole-branch review gets a package too: run
`bash scripts/review-package PLAN_FILE MERGE_BASE HEAD` by its absolute path,
from the working tree you're executing in (MERGE_BASE = the commit the
branch started from, e.g. `git merge-base main HEAD`) and include the
printed path in the final review dispatch, together with the path to
`verify.txt`, so the final reviewer reads one file instead of re-deriving
the branch diff with git commands, and can check the verification record. Dispatch
on the most capable available model (see SKILL.md's Model Selection), using
superpowers:requesting-code-review's
[code-reviewer.md](../../requesting-code-review/code-reviewer.md). Point it at
the ledger's deferred-minor and parked lines so it can triage which must be
fixed before merge.

If the final whole-branch review returns findings, dispatch ONE fix subagent
with the complete findings list — not one fixer per finding.
Per-finding fixers each rebuild context and re-run suites; a real
session's final-review fix wave cost more than all its tasks combined.
Then run exactly one scoped re-review of the fix wave
(`bash scripts/review-package PLAN_FILE FIX_BASE HEAD` by its absolute path,
from the working tree you're executing in, over the fix range,
[re-review-prompt.md](../re-review-prompt.md)).
Adjudicate any residual findings as in the fix loop's breaker
(references/fix-loop.md): park with rulings, or rule on the load-bearing
ones and ledger what you decided. Only the four things that stop a running
plan (top of SKILL.md) stop you here. There is no second fix wave —
residual load-bearing findings surface to your human partner when
finishing-a-development-branch presents the options.

If the fix wave committed anything, run `verify-levels PLAN_FILE` again
before you finish: the record names the HEAD it verified, and
superpowers:finishing-a-development-branch rejects one that is stale.

### Finish

Before you delete anything, collect every ledger line containing `Ruling:` —
preflight rulings, parked findings, breaker adjudications, all of them — into
your final message under "Rulings I made", in the order you made them, each
with what it costs if wrong, and every `minor (deferred)` line under
"Deferred minors". Both lists are exhaustive: if the ledger holds a
ruling, the list holds it. That list is the only place the decisions you
took on your human partner's behalf reach them — they read it and rework
whatever you got wrong. A ruling that dies with the workspace was a decision
made in secret.

When the final whole-branch review is clean and its fixes are merged,
delete this plan's workspace (`rm -rf <workspace>`) — the git history is
the record now. Sibling directories belong to other plans; leave them
alone.

Use superpowers:finishing-a-development-branch.
