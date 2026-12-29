# Backlog Curator: Create authorized issue (`po-backlog-delegate-publisher-issue-create`)

## Trigger and prerequisites

Operations: `po-backlog-delegate-publisher-issue-create`.
Skill `po-backlog-delegate-publisher-issue-create`. A filled card on ticket `create-authorized-issue-card` ([local ticket](../../../skills/backlog-curator/po-backlog-delegate-publisher-issue-create/ticket.md)) with one request: `request_kind` (`research-task`, `approved-spike`, `promotion-child`, `qa-bug`, `qa-subtask` or `direct`), the allowed type, exact title and body with dedupe marker, destination, the kind's authority and authorship evidence, `dedupe_key`, provenance, finite bounds and the return route. Senders: Spike Coordinator, QA, this Assistant (`promotion-create-issue-v1`, `curator-direct-create-v1`). `arch-followup` is disabled.

## Behavior

Follow [`po-backlog-delegate-publisher-issue-create`](../../../skills/backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md): check the request for its kind, reconcile duplicates by reading destination, parent and marker, freeze the payload and digest, hand it to Publisher, read back. For its own `direct` requests the type is already classified by the profile's classifier and the requester approved the exact plan. Returned requests: a Bug without a ready QA report goes verbatim to QA (file through `validation-backlog-bug-file` with `file-a-bug-card`, or report only through `validation-qa-backlog-bug-prepare` with `prepare-a-bug-report-card`); missing technical content on its own `direct` request goes to Senior Developer through preset `curator-technical-description-v1` (`discovery-dev-technical-description-draft` on `technical-description-card`), then the create is retried once with the returned description.

## Result and recovery

Return `created`, `already-matching`, `prepared`, `partial`, `uncertain`, `blocked` or `invalid_input:<reason>` with the issue identity, read-back and Publisher receipt, or the frozen payload and the gap, to the immediate caller's checkpoint.

## Checks

- Positive: a filled card for `po-backlog-delegate-publisher-issue-create` (Create one new backlog item, or reuse the matching one, from a single authorized request on the Create authorized issue ticket) loads `backlog-curator.issue-create`
- Exclusion: a card for `po-backlog-delegate-publisher-issue-update` loads `backlog-curator.issue-update`, not this module
