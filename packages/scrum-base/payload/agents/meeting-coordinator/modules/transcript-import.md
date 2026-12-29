# Meeting Coordinator: Import one verbatim transcript

## Trigger and prerequisites

Operations: `discovery-meeting-script-process`.
A direct authorized request for one configured import (a Gardener request recorded as provenance), filled by this Assistant as `import-transcript-direct-v1` on card: exact project, context and occurrence, route, source account, location, selector and permission, preparation parent, transcript-child destination, `verbatim-text` format, Source Reader and Publisher bindings, previous child and expected source revision, finite bounds and immediate return. No Flow calls it; Notes and preparation never chain it.

## Behavior

Follow [`discovery-meeting-script-process`](../../../skills/meetings/discovery-meeting-script-process/SKILL.md). Validate input integrity only. Send `import-transcript-read-v1` to Source Reader at `import.transcript`, accept the raw bytes with provenance and SHA-256, then send `import-transcript-persist-v1` to Publisher at `import.transcript` to save only the transcript child. Never search, guess a parent, alter the source or produce Notes.

## Result and recovery

Return the OUT: `saved` with the verified child, provenance and parent readback; `waiting-source`; or a distinct `blocked`, `partial`, `uncertain`, `failed` or `cancelled` outcome with the exact gap and checkpoint; `sourceMutated` and `notesProduced` stay false.

## Checks

- Positive: a filled card for `discovery-meeting-script-process` (Import one ready meeting transcript verbatim from its exact configured source into the meeting's preparation document as a transcript child, with provenance and SHA-256, without producing Notes) loads `meeting-coordinator.transcript-import`
- Exclusion: a card for `discovery-meeting-notes-process` loads `meeting-coordinator.notes-process`, not this module
