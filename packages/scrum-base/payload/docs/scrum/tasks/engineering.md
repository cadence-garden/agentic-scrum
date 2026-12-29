# Scrum engineering admission
Technical Breakdown selects admitted delivery issues assigned to the confirmed current
user in the declared delivery scope (the composing package defines how work is
admitted, for example a current timebox). An existing Dev child at initial selection causes
a read-only skip. Otherwise prepare a proportional approximate implementation plan
and one Dev Task at `Delivery / Ready`, preserving parent status. No QA child or
automatic parent transition is implied. Read every child completely, within the
assignee scope, and keep an unavailable read apart from an absent child.

Ship selects admitted `Delivery / In Progress` issues assigned to the confirmed current
user, excluding Spikes. Require completed Dev/QA refinement and exactly one eligible
Dev Task at `Delivery / Ready`; a missing, multiple, foreign or already started child
skips without writes; verify dependencies and accepted completion evidence, request the child's start from Publisher and read it back, then implement and verify the requested scope. Never take
over or reset a child, or treat a read and a write as one atomic lock. After all scope
verification, draft PR publication, verified source links and handoff receipts,
request from Publisher the moves of the Dev child to `Delivery / Done` and the parent to `Delivery / Evaluation`,
with readback. Partial or blocked evidence retains the actual states.
The parent's start (`Delivery / In Progress`) is a human step by default; an explicit
scoped user direction may authorize one addressed transition and changes no default.
Parent closure/QA progression follows separately verified merge and environment
acceptance. No admission state substitutes for dependency completion or required review.

Planning uses the configured backlog order, the ready-for-planning gate and the
human-approved delivery plan, skips attention-held candidates, includes unfinished
directed prerequisites and verifies that required code is merged to its base before
dependent delivery. How work is admitted (for example a timeboxed planning event) is
defined by the composing process package.

For Stories apply [Story Ready](../platform/definition-of-done.md#story-ready).
Explicit project/runtime/verification bindings and [status permissions](../process/agent-status-permissions.md)
remain required. Publisher handles prepared immutable changes; it does not decide process admission or whether a delegated PR is merged.
