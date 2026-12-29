# Backlog Curator: Update authorized issue (`po-backlog-delegate-publisher-issue-update`)

## Trigger and prerequisites

Operations: `po-backlog-delegate-publisher-issue-update`.
Skill `po-backlog-delegate-publisher-issue-update`. A filled card on ticket `update-authorized-issue-card` ([local ticket](../../../skills/backlog-curator/po-backlog-delegate-publisher-issue-update/ticket.md)) with `target_issue`, `expected_revision`, one exact `change`, `source_skill`, authority covering exactly that change, finite bounds and the return route. Senders: Product Owner (`po-refine-issue-update-v1`, revise path of `discovery-po-meeting-refinement-resolve`), QA (`qa-issue-update-v1`), this Assistant (`promotion-update-issue-v1`, `curator-direct-update-v1`; a manual request arrives through the Gardener as provenance).

## Behavior

Follow [`po-backlog-delegate-publisher-issue-update`](../../../skills/backlog-curator/po-backlog-delegate-publisher-issue-update/SKILL.md): check the request, compare the remote revision with `expected_revision`, freeze the exact change and digest, hand it to Publisher (as a publication-execute package on `publication-execute` when the change is one step of a larger publication), read back. Curator never decides what to change and never creates an item here.

## Result and recovery

Return `updated`, `already-matching`, `blocked` (including `revision_conflict`), `failed`, `uncertain` or `invalid_input:<reason>` with the saved revision, read-back and Publisher receipt, or the prepared payload and the gap.

## Checks

- Positive: a filled card for `po-backlog-delegate-publisher-issue-update` (Apply one exact, authorized change to one existing issue (title, body or named section, field values, or one parent or blocking link) from the Update authorized issue ticket) loads `backlog-curator.issue-update`
- Exclusion: a card for `po-backlog-delegate-publisher-issue-create` loads `backlog-curator.issue-create`, not this module
