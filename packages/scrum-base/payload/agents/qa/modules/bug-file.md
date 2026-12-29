# QA: File a bug (`validation-backlog-bug-file`)

## Trigger and prerequisites

Operations: `validation-backlog-bug-file`.
A card on ticket `file-a-bug-card` with the report verbatim and its links, the expectation or `to be agreed`, the backlog, the deployment bindings (Bug template, type, gate, default assignee), explicit authority for one Bug or one duplicate-case comment, prior effects and the return route. A verification-run case adds `verification.run`, `verification.case`, `verification.description_revision` and `verification.observed`. An ambiguous backlog is asked before any write.

## Behavior

Follow [`validation-backlog-bug-file`](../../../skills/qa/validation-backlog-bug-file/SKILL.md) end to end: intake, duplicate decision, report through `qa.bug-prepare` when needed, creation through `qa.bug-create`, verified readback. A confident open duplicate gets one case comment (`bug-case-comment-v1` through Publisher); a possible match waits for the requester; never a second Bug for an open one. Request ID + `verification.run` + `verification.description_revision` is the replay identity. No Dev investigation is dispatched (`file-a-bug-card`, `validation-backlog-bug-file` step 6): investigation starts when Delivery selects the Bug.

## Result and recovery

Return the Bug URL with its verified fields and parent or parentless placement, or the duplicate comment link, or the exact blocker, correlated to the Request ID. Nothing beyond the authorized Bug or comment is written.

## Checks

- Positive: a filled card for `validation-backlog-bug-file` (QA files one bug end to end from a symptom, a link to the original report or a failed verification-run case) loads `qa.bug-file`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
