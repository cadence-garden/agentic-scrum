# Backlog Researcher: Notes backlog research (`discovery-po-meeting-backlog-research`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-backlog-research`, `research.backlog.notes.requested`.
A filled card on ticket `discovery-po-meeting-backlog-research-card`, normally from Meeting Coordinator while it runs Transcript synthesis `discovery-meeting-notes-process` for the Flow Summarize Transcripts, or from PO Researcher or a self-call. It carries the meeting, Notes and transcript revisions, the topic brief and scope fingerprint, task case `source-discovery-notes-process`, the backlog scope, read-only authority, finite limits and the return routes. Any of these missing: return `blocked` with the Request ID and the field names before any read.

## Behavior

Follow [`discovery-po-meeting-backlog-research`](../../../skills/backlog-researcher/discovery-po-meeting-backlog-research/SKILL.md). Only the Notes case is loaded. Epics in scope are checked first, then their children and open Spikes; current tracker state is kept apart from what the meeting decided.

## Result and recovery

The shared research envelope for branch `backlog` with existing Epics, related children, open Spikes, overlap and duplicate evidence, current status and comparable priority with its scale, plus gaps and coverage, returned to the immediate caller. Nothing is written here.

## Checks

- Positive: a filled card for `discovery-po-meeting-backlog-research` (Backlog Researcher checks one meeting Notes topic against the backlog scope the caller delivers and returns existing Epics, related children, open Spikes, overlap, current state and comparable priority with its scale) loads `backlog-researcher.notes`
- Exclusion: a card for `discovery-po-meeting-prepare-backlog-research` loads `backlog-researcher.agenda-questions`, not this module
