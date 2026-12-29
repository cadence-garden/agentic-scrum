# Scrum refinement policy
Select up to five issues at `Refinement / Ready` (or carrying `process/ready-for-refinement`
where the binding uses the label), by backlog priority, within confirmed scope,
and exclude attention-held issues. Any pre-existing refinement contribution
causes a read-only already-started skip, except for a later round (below). Ordinary
discussion does not count.
Admitted work proceeds through ordered Dev and QA contributions and PO facilitation;
its own attention label does not interrupt that same admitted invocation.

After successful read-back of all required contributions, the facilitator requests Status Done from Publisher. Read back Refinement / Done to confirm the pass while
retaining issue state and human review. Preserve the entry skip and report
incomplete checks or failed status writes as incomplete.

Resolve logical type and functional nature independently before estimation. Only a
confirmed functional User Story receives `Estimate: N SP`, with N in 1, 2, 3, 5, 8.
Bug, Chore, Spike, Epic, Task, Doc, nonfunctional Stories and unknown/conflicting
classification receive no SP, including no zero. QA and Designer do not estimate. Technical Stories stay nonfunctional for estimation.
Dev supplies the estimate; PO
preserves the eligible final estimate and has Publisher write the existing Story Points field only
when supported, and never clears an existing field without separate authority. Absence does not block refinement or authorize field creation or
changed authentication. Failed writes remain partial outcomes. Preserve unresolved
questions and human planning-readiness decisions. Read the relevant source/design evidence and required role contributions.

## Re-refinement after Questions

An open question can make the current Dev or QA assessment provisional: a different
answer would change the plan. Every Dev and QA refinement comment ends with one line,
`**Re-refinement after Q&A:** needed (Q2, Q4)` or `**Re-refinement after Q&A:** not needed`.
Write `needed` only when a different answer to a named open question of yours would
change the plan, estimate, acceptance-criteria feasibility or test scenarios; answers
that only add detail inside the described plan are `not needed`.

The facilitation summary aggregates the verdicts in a line after **Open questions**:
`needed — Dev (Q2), QA (Q4)` when any contribution says `needed`, else `not needed`.
A `needed` aggregate requires at least one open question; if every named question is
already answered, write `not needed` with a one-sentence reason. While the aggregate is
`needed`, the Dev estimate is labelled `(provisional)` and no Story Points are written.

**Later round.** An issue at `Refinement / Ready` is a later round when its latest
facilitation summary says `needed`, a Questions session completed after it with its
answers recorded on the issue, and no comment of the next round exists yet. A later
round is admitted despite earlier refinement comments; otherwise the already-started
skip applies. Ambiguous history (round number or answer session unclear) is skipped
and reported, never run as a duplicate round. Round N reads the earlier rounds and the
answers first, has Publisher publish only what changed under the same headings with
`(round N)` appended, and ends with a new verdict. The latest verdict decides the
next route; each composing process keeps only its return-routing row.
