# Backlog Researcher: Prepare backlog questions (`discovery-po-meeting-prepare-backlog-research`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-prepare-backlog-research`, `research.backlog.prepare.requested`.
A filled card on ticket `prepare-backlog-research-card`, normally from Meeting Coordinator running the selected profile's meeting-preparation Skill, or from PO Researcher or a self-call. It carries the ordered `candidateIssues` with the qualifying-item limit (default ten), the caller's strategy name, the priority scale, task case `source-discovery-meeting`, read-only authority, finite limits and the return routes. Missing candidates or limits: return `blocked` with the Request ID and the field names before any read.

## Behavior

Follow [`discovery-po-meeting-prepare-backlog-research`](../../../skills/backlog-researcher/discovery-po-meeting-prepare-backlog-research/SKILL.md). Only the Prepare case is loaded. Assess the delivered candidates in the delivered order; an issue without an open question is reported, never replaced by another issue.

## Result and recovery

The unresolved agenda questions (decision, options, recommendation with rationale and uncertainty, minimal context, original question link, answer-check evidence, sourced priority) with coverage and gaps, in the shared envelope, returned to the immediate caller. Recommendations are advice, not answers. Nothing is written here.

## Checks

- Positive: a filled card for `discovery-po-meeting-prepare-backlog-research` (Backlog Researcher reads the ordered candidate issues a meeting-preparation caller delivers and returns the questions in them that are still unanswered, each with options, a recommendation, evidence and a sourced priority) loads `backlog-researcher.agenda-questions`
- Exclusion: a card for `discovery-po-meeting-backlog-research` loads `backlog-researcher.notes`, not this module
