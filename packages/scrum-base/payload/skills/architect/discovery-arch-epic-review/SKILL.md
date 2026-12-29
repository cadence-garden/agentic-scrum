---
name: discovery-arch-epic-review
description: Advisory, comment-only architecture review of one Epic; disabled in refinement until the Architect role is described and kept only as a definition for re-enablement.
---

# Epic refinement review (disabled)

Owner: Architect · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

> **Disabled in refinement until the Architect role is described.** Refinement invites Dev, QA and PO only, and no refinement route invokes this Skill. The direct preset `arch-epic-review-direct-v1` and manual requests are **dormant** as well, so no invitation, preset or follow-up route that reaches this Skill is active. Any ticket for it returns `invalid_input:kind_disabled` with no effect. Everything below describes the behaviour for re-enablement only.

## Purpose

When re-enabled, the Architect looks at one Epic during refinement and says where its architectural boundaries, dependencies and risks lie and which issues need a deeper investigation. The review is advisory and comment-only: it changes no status, decides nothing about the product and creates nothing itself. Source status is **planned**: full review steps are defined when the Skill is activated.

**Mandatory disposition (when re-enabled).** Architect would be invited for every admitted item of a refinement round and always returns one explicit disposition with a comment: `contributed` (the advisory comment), `not_applicable` (a short comment saying why this role has nothing to add) or `blocked` (the missing input). Silence is never a disposition. A non-Epic item returns `not_applicable` (not an Epic), never `blocked`; an Epic before activation returns `blocked` (review not activated).

**Executor.** Architect (level L3, work item type Epic). Refinement Coordinator owns ordering; Product Owner owns product decisions. Ordering once re-enabled: Dev → QA → Architect → PO resolution (today: Dev → QA → PO).

## Who calls it

No caller is active.

| Caller and preset | State | Returns to |
| --- | --- | --- |
| Refinement Coordinator running through preset `refine-arch-review-v1` | **Disabled** | The Coordinator's checkpoint |
| Architect, preset `arch-epic-review-direct-v1` | **Dormant** | Immediate return |
| Manual one-time request through the Gardener (receiving Assistant becomes initiator, request kept as provenance) | **Dormant** | That Assistant, once |

The refinement Flow Discovery · Refine Backlog would reach this Skill only indirectly through the Coordinator; it has no own preset.

## Requirements

**Card:** Architect Epic refinement review · Ticket contracts, local [ticket.md](ticket.md). When re-enabled, the caller fills it and sends card + inputs to Architect; an incomplete card comes back unexecuted with the reason.

| Field (IN) | Required content |
| --- | --- |
| `item`, `epic` | The admitted item with revision and Issue Type; `epic` is the same reference for an Epic, otherwise null. For an Epic: its child issues, current body and comments |
| `architecture_docs` | Linked architecture documentation with revisions |
| `publication_binding` | The verified Publisher binding for the comment; a missing binding returns the composed comment and the gap and starts the Publisher learning flow |
| `prior_effects` | An existing Architect comment for this request, or verified absence |
| Scope, bounds and return | Permitted comment scope, finite bounds, return checkpoint |

## Procedure

Today: return `invalid_input:kind_disabled` and stop. Once re-enabled and activated:

1. **Validate** the admitted item and inputs; missing inputs return `blocked`. A non-Epic item gets a short comment and returns `not_applicable`. An Epic before activation gets a short comment and returns `blocked` (review not activated).
2. **Load** the Epic, its children and comments, and the linked architecture documentation.
3. **Assess** boundaries, dependencies and risk; name the issues that need deeper investigation. With no architectural concern, return `not_applicable` with a short reason.
4. **Post one advisory comment**: Architect composes it and hands it to Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); no status change.
5. **Return** the disposition, comment link and recommended investigations to the caller.

| Action | Owner → Skill | Contract and preset | When |
| --- | --- | --- | --- |
| Advisory comment | Publisher; Architect composes the content | Publisher route, read back through Publisher's result | Step 4. **Dormant** |
| Follow-up issues (if any) | Backlog Curator → [Create authorized issue](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) (`request_kind: arch-followup`) | `arch-followup-issue-create-v1` | **Disabled**: Backlog Curator returns `invalid_input:kind_disabled`; when re-enabled, only if the caller authorizes follow-ups. Architect never creates directly |

```mermaid
flowchart TD
  A["DORMANT: no active route; any ticket returns kind_disabled"] -.->|after re-enablement| T{"Admitted item an Epic?"}
  T -->|No| NE["Short comment; NOT_APPLICABLE"]
  T -->|Yes| B{"Review activated?"}
  B -->|No| X["Short comment; BLOCKED with the reason"]
  B -->|Yes| C["Load Epic, children, architecture docs"]
  C --> N{"Architectural concern?"}
  N -->|No| NA["Short comment; NOT_APPLICABLE"]
  N -->|Yes| D["Assess boundaries, dependencies, risk"]
  D --> E["Advisory comment through Publisher"]
  E --> Z["CONTRIBUTED with recommended investigations"]
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `disposition` | Required `contributed`, `not_applicable` (with reason) or `blocked` (missing input) |
| `correlation` | Request and upstream correlation, exact revisions |
| `comment` | Comment link and read-back, required for every disposition |
| `investigations` | Recommended deeper investigations with reasons |
| `questions` | Open questions |
| `gaps` | Missing sources or bindings |

Today the only outcome is `invalid_input:kind_disabled`, with no comment and no follow-up.

## Recovery

- Disabled or dormant route: return `invalid_input:kind_disabled` untouched; never post, never forward.
- When re-enabled: reconcile `prior_effects` before posting so a retry never adds a second comment.

## Metadata

| Setting | Value |
| --- | --- |
| Executor | Architect |
| compute | judgment |
| Limits | One Epic per invocation (within a refinement round only once re-enabled); comment-only; finite bounds from the ticket |
| Readiness | **Disabled** in refinement; source status planned (Phase 2); Publisher binding unverified |
| catalog ID | `discovery-arch-epic-review` (role library) |
