# Plan-Level Verification

Part of superpowers:executing-plans. Every task in the plan is complete.

First, finish the plan's closing sections. The last
task's brief ends at the first plan-level heading after it (`task-brief`
names it), so nothing from there on is in any brief. Read those sections
and run every check they name, comparing each `Expected:` line; fix any
failure like a failing step before you verify. Plan-authoring
notes (self-review, execution handoff) are not steps.

After the last task's ledger line and before the final review, run
`bash ../../verification-before-completion/scripts/verify-levels PLAN_FILE` by its
absolute path, from the working tree you're executing in, with everything
committed. It runs the plan's format, lint, typecheck, build, unit,
integration, e2e, and sonar commands in that order, requires fresh e2e
evidence, and writes
`docs/superpowers/evidence/<plan-basename>/verify.txt`.
superpowers:verification-before-completion says how to read it.

A non-zero exit means the plan is not complete: find the cause with
superpowers:systematic-debugging, fix it, commit, run it again. Fix a failed
gate in the code. Do not weaken the plan's Test Strategy or Quality Gates
lines to make it pass, and do not suppress what a gate found
(`eslint-disable`, `@ts-ignore`, `NOSONAR`, a loosened config) — editing a run
command or turning a level into `none — <reason>` is a ruling, ledgered like
any other deviation.
