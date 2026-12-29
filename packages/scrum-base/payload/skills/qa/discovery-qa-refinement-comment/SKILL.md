---
name: discovery-qa-refinement-comment
description: >-
  QA — post Refinement — QA on ready-for-refinement issues.
  Scenario- and journey-oriented testability. Parent: discovery-meeting-refinement-hold.
---

# QA — refinement comment

Owner: QA

QA's part of one admitted refinement round: one `## Refinement — QA` comment with executable, journey-oriented scenarios, meaningful gaps and the targeted regressions for the item. Comment-only: that one comment is the Skill's only write. No status change, no body edit, no label, and no Attention or other project field. When attention is needed, the comment's bottom line says so and the Skill returns `attention_needed` with the reason to its caller; the refinement facilitator (Product Owner side) decides whether to set the gate (in Scrum, the label `process/needs-attention`).

QA always returns an explicit disposition and always posts one comment for it: `contributed` (scenarios and gaps), `not_applicable` (one sentence on why there is no QA scope) or `blocked` (the missing input). Silence is never a disposition.

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| compute | judgment |
| `agent` | qa |
| `work_item_types` | issue |
| `status` | active |
| `parent_flows` | discovery-meeting-refinement-hold |
| `batch` | one item per invocation; the parent sends at most five per call |
| `limits` | the ticket supplies finite bounds, attempt cap and fallback owner; a missing setting blocks the dependent work |

## Before you start

1. [QA role](../../../agents/qa/core.md) and its [issue-refinement case](../../../agents/qa/cases/refinement.md).
2. The filled ticket and the caller's preset.
3. The parent Skill `discovery-meeting-refinement-hold`, for admission and ordering.
4. The [Comment layout](#comment-layout) below.

Before drafting and again before publishing, apply the
[shared publication contract](cadence-resource:@cadence-garden/assistant-base:docs/process/publication-templates.md#carry-context-to-the-next-participant).
Keep the marker and the agent details block of the comment layout in the
accepted comment, then verify both in the published comment.

## Invocation cases

Each caller fills the ticket through its own preset; QA checks IN before any effect and returns OUT to that caller once.

| Case | When | Preset | Dev predecessor | Return |
|------|------|--------|-----------------|--------|
| Refinement Coordinator running `discovery-meeting-refinement-hold` | An admitted item in the current round, after this invocation's Dev contribution | `refine-qa-contribution-v1` (Coordinator-owned) | Required | The parent's checkpoint |
| QA direct | QA is asked to contribute to one item's refinement outside a round | `qa-refinement-contribution-direct-v1` (QA-owned, defined in the [refinement module](../../../agents/qa/modules/refinement-contribution.md#caller-owned-preset)) | The Dev comment, or a justified absence recorded in `dev_predecessor` | Immediate, to the direct caller |
| Manual one-time request through the Gardener | A person asks for QA's refinement view of one item | The receiving Assistant fills the direct preset and records the person's request, routed by the Gardener, as `provenance` | As in the direct case | Once, to that Assistant |

There is no public command, schedule or other initiator kind. Flow Refine Backlog reaches this Skill only through the Coordinator.

## Preconditions

- The parent admitted the item after its input-integrity check, with no QA refinement comment for this round yet. Dev's contribution from the same invocation is expected and does not trigger the entry skip.
- Coordinator case: the current invocation's Dev contribution must be available before QA starts. A missing or failed Dev contribution leaves a partial thread: send the `blocked` comment naming the missing Dev input to Publisher as a publication request and return `blocked`; do not bypass the order.
- Direct and manual cases: the Dev comment, or a recorded reason why there is none (for example no development scope). An absence without a reason is a missing input and returns `blocked`.
- A verified Publisher binding in `publication_binding`. Without it, return the drafted comment as a gap.

## Steps

1. **Validate IN** against the ticket fields. A missing required field: post the `blocked` comment (when Publisher is bound) and return `blocked` with the exact field names.
2. **Load** the Story, linked requirements and specifications, earlier QA decisions and the Dev comment. Align scenarios with Dev's **Visual & behavior** where it applies, without repeating file lists.
3. **Apply the role case.** Keep the expectation sources; derive executable scenarios (precondition, user action, observable outcome, AC link) that cover material error, permission and regression paths; expose meaningful gaps and questions. Proposed AC or specification changes stay proposals. An item with no QA scope gets `not_applicable` with a short reason instead of scenarios.
4. **Name the targeted regressions**: map scenarios to AC and contracts, and list the affected inputs, outputs, delegation, cards, callbacks and retry paths to re-check; unresolved test prerequisites go to the gaps. Scenarios are not an executed result.
5. **Draft** the comment with the [Comment layout](#comment-layout), sized to the item: what will be tested and the main risks first, then scenarios and regressions, machine fields last in the closed details block.
   End the comment with the re-refinement verdict line of the [re-refinement contract](../../../docs/scrum/tasks/refinement.md#re-refinement-after-questions).
6. **Reconcile and publish one QA comment for every disposition** — the contribution, the not-applicable reason or the blocking input. QA composes the comment and hands it to Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Publisher selects and executes the write and returns the readback. This comment is the only write: QA sets no Attention or other project field. No GitHub label is used for attention or refinement signalling. When the finding needs attention, the comment's bottom line (**In short**) states it, and step 7 returns `attention_needed` with the reason. On uncertain publication, inspect the current comments before retrying; never duplicate a completed round or discard human edits.
7. **Return** the disposition, the comment link and readback, a scenario summary, the open questions and, when attention is needed, `attention_needed` with its reason to the caller. Product Owner gathers them into the synthesis; the refinement facilitator decides whether to set the attention gate.

```mermaid
flowchart TD
  A["QA receives the filled ticket"] --> B{"IN complete and Dev input present or justified?"}
  B -->|No| X["Publish blocked comment; return BLOCKED with the missing input"]
  B -->|Yes| C["Load item, specifications, earlier QA decisions, Dev comment"]
  C --> N{"QA scope for this item?"}
  N -->|No| NA["Publish not-applicable comment; return NOT_APPLICABLE with reason"]
  N -->|Yes| D["Derive executable scenarios and gaps"]
  D --> E["Targeted regressions and unresolved prerequisites"]
  E --> F["Draft Refinement — QA comment"]
  F --> G["Hand to Publisher; read back"]
  G --> Z["Return CONTRIBUTED with comment link, scenario summary, questions and attention_needed when needed"]
```

## Comment layout

Simplest view first, machine fields last, in the [scan-first shape](cadence-resource:@cadence-garden/assistant-base:docs/process/comment-voice.md#the-scan-first-shape): the **In short** bottom line, short sections, a small source line. Sections without content are left out.

```markdown
<!-- refinement:qa:<item> -->
## Refinement — QA

**In short:** we will test <what, in user terms>. **Main risks:** <risk>, <risk>. **Needs attention:** <reason, only when attention is needed>.

### Scenarios
| # | Given | When | Then | AC |
| --- | --- | --- | --- | --- |
| 1 | <precondition> | <user action> | <observable outcome> | AC<n> |

### Targeted regressions
- <affected inputs, outputs, delegation, cards, callbacks, retry>

### Gaps and open questions
1. <question> — options: <a> / <b> — answer: @<handle>

<sub>Sources: <item>@<revision> · <Dev comment> · <specifications></sub>

<details><summary>Agent details</summary>

- `disposition`: `contributed` | `not_applicable` | `blocked`
- `unresolved_prerequisites`: <list, or none>
- `card`: · `preset`: <preset id> · `skill`: <skill>@<revision>
- `item`: #<n>@<revision> · `dev_predecessor`: <comment link or justified absence> · `run`: <run-id>
- `question_routing`: <question number → routing role, internal only> · `attention_needed`: <reason | none> · `gaps`: <missing predecessor, sources or bindings>

</details>
```

Each open question is addressed to the person who must answer, by the tracker handle looked up for them (the requester included), per [comment voice](cadence-resource:@cadence-garden/assistant-base:docs/process/comment-voice.md#name-people-by-their-tracker-tag). Visible text never prints a role for a person; the routing role stays in `question_routing`. A handle that cannot be looked up is listed in `gaps`.

For `not_applicable` or `blocked`: the marker, the heading, one plain sentence (no QA scope, or which input is missing, and the attention reason when attention is needed), then the details block.

## Voice

Natural tester — right-sized to the story. Tie scenarios to what users see; no mandatory opening phrases.

## Delegation

| Direction | Skill or capability |
|-----------|-------|
| **Called by** | `discovery-meeting-refinement-hold` through the Refinement Coordinator; QA direct; a manual request through the Gardener |
| **Reads** | The item, its comments and linked sources supplied or referenced by the ticket |
| **Writes** | One comment through Publisher; nothing else (no field, label, status or body edit) |
| **Returns** | The disposition and, when attention is needed, `attention_needed` with the reason; the refinement facilitator decides the gate |

## Status transitions

None — comment-only. No status change, no body edit, no label, no Attention or other project field.

## Checklist

- [ ] One comment published for the disposition, with the marker and the closed details block, and read back
- [ ] Nothing else written; attention, when needed, is in the bottom line and returned as `attention_needed`
- [ ] Comment length fits scope; scenarios are executable walks
- [ ] Scenarios cover AC and Dev **Visual & behavior** (when the Dev comment exists)
- [ ] Permission and regression paths noted when relevant
- [ ] Targeted regressions and unresolved prerequisites are named
- [ ] Follow the parent entry decision; no contribution to an issue skipped as already started

Context routing: discovery-qa-refinement-comment.
