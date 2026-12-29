# Assistants and Skills in a Scrum installation

Doc: Scrum process overview · map of Assistants, the Skills they own and the Flows that call them

The issues are the source of truth; this page is an index. A row names an Assistant by its issue and its
package path, so the page stays valid while packages move. Status words: **active** (authored in a released
package), **authored** (on the package's main branch, not released yet), **planned** (issue only).
Every write any Assistant composes goes through Publisher
([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)).
Scrum runs manually: every Flow below starts on the owner's request through the Gardener; no start-system
caller and no schedule is registered.

## Product and discovery (Scrum Base)

| Assistant | Issue · path | Skills it owns that Scrum Flows call | Called from |
| --- | --- | --- | --- |
| Product Owner | `agents/product-owner/` | `discovery-po-meeting-refinement-resolve`; sprint planning decisions | Refine Backlog, Plan Sprint · Scrum |
| Scrum addition of the Product Owner | Product Owner · Scrum addition · [`docs/scrum/additions/product-owner.md`](../additions/product-owner.md) | Presets `po-curation-request-v1`, `po-prepare-request-v1`, `po-plan-sprint-direct-v1`; Scrum question routing | Product Owner in the Scrum profile |
| Backlog Curator | `agents/backlog-curator/` | `discovery-backlog-spike-promote`; in Scrum also [`discovery-po-backlog-hierarchy-group`](../../../skills/backlog-curator/discovery-po-backlog-hierarchy-group/SKILL.md), [`discovery-po-backlog-item-classify`](../../../skills/backlog-curator/discovery-po-backlog-item-classify/SKILL.md), [`discovery-po-backlog-prioritize`](../../../skills/backlog-curator/discovery-po-backlog-prioritize/SKILL.md), [`po-backlog-status-update`](../../../skills/backlog-curator/po-backlog-status-update/SKILL.md) | Promote Spikes, Summarize Transcripts · Scrum, Product Owner requests |
| Scrum addition of the Backlog Curator | Backlog Curator · Scrum addition · [`docs/scrum/additions/backlog-curator.md`](../additions/backlog-curator.md) | Scrum curation context | Backlog Curator in the Scrum profile |
| Meeting Coordinator | `agents/meeting-coordinator/` | `discovery-meeting-notes-process`, `discovery-meeting-script-process`, `discovery-po-meeting-assessment-create`; in Scrum also [`discovery-meeting-prepare`](../../../skills/meeting-coordinator/discovery-meeting-prepare/SKILL.md) | Summarize Transcripts, Prepare Meeting |
| Scrum addition of the Meeting Coordinator | Meeting Coordinator · Scrum addition · [`docs/scrum/additions/meeting-coordinator.md`](../additions/meeting-coordinator.md) | Declares meeting preparation, its card and save site | Meeting Coordinator in the Scrum profile |
| Meeting Action Processor | `agents/meeting-action-processor/` | `process-approved-meeting-notes-actions` | Process Meeting Notes |
| Refinement Coordinator | `agents/refinement-coordinator/` | `discovery-meeting-refinement-hold` with the Scrum child [`discovery-meeting-refinement-hold-scrum`](../../../skills/refinement-coordinator/discovery-meeting-refinement-hold-scrum/SKILL.md); `discovery-po-meeting-refinement-facilitate`; `discovery-backlog-questions-resolve` | Refine Backlog · Scrum, [Answer Questions · Scrum](../../../skills/flows/answer-questions-scrum/SKILL.md) |
| Question Router | `agents/question-router/` | `discovery-open-questions-route`; Scrum route = nearest suitable calendar occurrence | Refine Backlog, Answer Questions |
| Backlog Researcher | `agents/backlog-researcher/` | Agenda input: (`discovery-po-meeting-prepare-backlog-research`); also the meeting and spike backlog research Skills | Prepare Meeting, Summarize Transcripts, Refine Spikes |
| Meeting History, Documentation and Communications Researchers | Meeting History Researcher · Meeting Documentation Researcher · Meeting Communications Researcher · `agents/meeting-history-researcher/`, `agents/meeting-documentation-researcher/`, `agents/meeting-communications-researcher/` | Meeting and spike research branches; history also `discovery-po-meeting-prepare-history-research` | Prepare Meeting, Summarize Transcripts, Refine Spikes |
| PO Researcher | `agents/po-researcher/` | Research operations for the Product Owner | Product Owner |

## Spikes and delivery (Scrum Base, other release lanes)

| Assistant | Issue · path | Entry Skill in Scrum Flows | Called from |
| --- | --- | --- | --- |
| Spike Coordinator | `agents/spike-coordinator/` (planned path) | `discovery-backlog-spike-refinement`, `discovery-spike-backlog-spike-investigate` | [Refine Spikes · Scrum](../../../skills/flows/refine-spikes-scrum/SKILL.md) |
| Senior Developer | `agents/senior-developer/` (planned path) | `delivery-dev-story-ship`, `delivery-technical-breakdown`, `discovery-dev-refinement-comment` | [Implement Stories · Scrum](../../../skills/flows/implement-stories-scrum/SKILL.md), [Break Down Stories · Scrum](../../../skills/flows/break-down-stories-scrum/SKILL.md), refinement |
| Implementation Planner | `agents/implementation-planner/` (planned path) | `delivery-planner-story-breakdown`, `delivery-planner-story-estimate` | Break Down Stories |
| Technical Reviewer | `agents/technical-reviewer/` (planned path) | Peer review Skills of the Core parent Flow | [Peer Review · Scrum](../../../skills/flows/peer-review-scrum/SKILL.md) |
| QA | QA in Scrum Base (`qa`, `agents/qa/`); card | `discovery-qa-refinement-comment`, story verification | Refine Backlog, Implement Stories, Verify Stories · Scrum |
| Architect | | Not invited to refinement | — |

## Sprint layer (this package)

| Assistant | Issue · path | Skills | Called from |
| --- | --- | --- | --- |
| Scrum Master | Scrum Master · `agents-library/operations/scrum-master-assistant.md` | Ceremony facilitation, sprint blockers summary, carryover, sprint completion check, coordination handoff, lane balance, sprint rollover, docs maintenance | Coordinate Sprint · Scrum, Check Sprint · Scrum, Roll Over Sprint · Scrum |
| Sprint Planning Coordinator | Procedure and cards in [`skills/flows/sprint-planning/`](../../../skills/flows/sprint-planning/SKILL.md) and [`skills/product/plan-sprint/`](../../../skills/product/plan-sprint/SKILL.md); role not yet registered, so the Product Owner performs its steps meanwhile | `plan-sprint-scrum` (Sprint planning commit), `delivery-po-sprint-backlog-plan` (Sprint backlog plan, the fit check) | Plan Sprint · Scrum, Scrum Master (`sm-plan-sprint-request-v1`), Product Owner (`po-plan-sprint-direct-v1`) |

## Shared services (assistant-base tools)

| Assistant | Issue | Use in Scrum |
| --- | --- | --- |
| Publisher | | Every write (comments, issues, fields, documents) composed by an owner |
| Source Reader | | Reads transcripts and other permitted sources |

The Flow-by-Flow view is in [Flow tree](flow-tree.md). Sprint settings of the Product Owner:
[`.cadence/roles/scrum/product-owner-sprint.example.yaml`](../../../.cadence/roles/scrum/product-owner-sprint.example.yaml).

