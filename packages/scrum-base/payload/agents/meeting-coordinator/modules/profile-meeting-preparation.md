# Meeting Coordinator: Meeting preparation through a profile addition

## Trigger and prerequisites

Operations: `meeting-coordinator.prepare.requested`.
A preparation request plus a selected profile whose Meeting Coordinator addition declares the meeting-preparation Skill, its card, its caller presets and the agenda save site. Without such an addition return `blocked: meeting preparation not declared by the selected profile`.

## Behavior

Load only the addition's declared Skill and follow it; Core holds no preparation procedure. When the addition selects research, fill `prepare-backlog-v1` (Backlog Researcher, Skill, card) and `prepare-history-v1` (Meeting History Researcher, Skill, card) with the caller-delivered candidates and previous Notes chain; the researchers do not re-select. The agenda save goes to Publisher with the addition's preset. Preparation never chains import or Notes.

## Result and recovery

Return the addition's declared result (one saved agenda with verified links and preserved human edits, or the exact gap) to the immediate caller, correlated to the Request ID.

## Checks

- Positive: a filled card for `meeting-coordinator.prepare.requested` loads `meeting-coordinator.profile-meeting-preparation`
- Exclusion: a card for `discovery-meeting-notes-process` loads `meeting-coordinator.notes-process`, not this module
