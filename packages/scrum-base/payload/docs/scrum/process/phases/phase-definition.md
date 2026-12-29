---
instance:
  id: product-phases
  type: process
  parent: process-definition.md
---

# Product phases (root)

> **Parent:** [process-definition.md](../process-definition.md)  
> **Detailed flow:** [backlog-issue-flow.md](../backlog-issue-flow.md)  
> **Statuses:** [status-workflow.md](../status-workflow.md)

Four **product phases** organize the PLO lifecycle. Each phase answers a different question; each has its own process map, gates, and planned Cadence skills.

## The four phases

| # | Phase | Question | Exit signal |
|---|-------|----------|-------------|
| 1 | [Ideation](ideation.md) | *What opportunity or problem should we explore?* | Meeting script or commissioned research brief |
| 2 | [Discovery](discovery.md) | *What should we build, and is it ready for the team?* | Stories at `Delivery / Ready` |
| 3 | [Delivery](delivery.md) | *How do we build and ship the increment?* | Merged PR; story at `Delivery / Evaluation` |
| 4 | [Validation](validation.md) | *Does it work, and did we learn enough?* | Story `Delivery / Done` or release validated |

## Phase flow

```mermaid
flowchart LR
  subgraph p1 [Ideation]
    I1[StakeholderSync]
    I2[DiscoveryMeeting]
    I3[MeetingScript]
    I1 --> I3
    I2 --> I3
  end

  subgraph p2 [Discovery]
    D1[MeetingNotes]
    D2[Spikes]
    D3[EpicsStories]
    D4[Refinement]
    D1 --> D2 --> D3 --> D4
  end

  subgraph p3 [Delivery]
    V1[DeliveryAdmission]
    V2[DevPlanning]
    V3[ImplementPR]
    V1 --> V2 --> V3
  end

  subgraph p4 [Validation]
    A1[QA]
    A2[StakeholderReview]
    A3[Knowledge]
    A1 --> A2 --> A3
  end

  p1 --> p2 --> p3 --> p4
```

Loops (not shown): refinement loop within Discovery; `Delivery / Ready` story re-enters Delivery; failed validation may spawn new Ideation/Discovery work.

## Backlog flow stages ↔ product phases

The [seven stages](../backlog-issue-flow.md#stages-and-sub-stages) in backlog-issue-flow map to product phases:

| Backlog stage | Product phase |
|---------------|---------------|
| 1 — Discovery & intake (1.3–1.5) | **Discovery** (intake sub-process) |
| 1 — Discovery meeting (1.1–1.2) | **Ideation** |
| 2 — Spike lifecycle | **Discovery** |
| 3 — Refinement | **Discovery** |
| 4 — Delivery admission | **Delivery** |
| 5 — Dev planning | **Delivery** |
| 6 — Implementation | **Delivery** |
| 7 — QA & closure | **Validation** |

## Legacy mapping (agent roster / PO config)

Documentation and runtime configs still reference four **workflow phases** in [agent-roster.yaml](cadence-resource:@cadence-garden/assistant-base:.cadence/roster.example.yaml) and the PO role configuration. Map them to product phases:

| Legacy workflow phase | Product phase(s) |
|----------------------|------------------|
| Discovery (roster) | Ideation + Discovery (intake, research, spikes) |
| Product Definition (roster) | Discovery (spike approve, refinement) |
| Delivery (roster) | Delivery |
| Post Release (roster) | Validation (knowledge preservation sub-process) |

**Migration note:** Product phases are the **documentation source of truth** going forward. Roster YAML will align in a follow-up change.

## Phase index

| Phase | Process map | Primary agents |
|-------|-------------|----------------|
| [Ideation](ideation.md) | Capture opportunity; produce meeting script | Meeting Coordinator, PO Researcher |
| [Discovery](discovery.md) | Structure backlog; spikes → stories → DoR | Meeting Action Processor, Spike Coordinator, Backlog Curator, Refinement Coordinator, PO Researcher |
| [Delivery](delivery.md) | Admit → plan → implement → merge | Senior Developer, Product Owner |
| [Validation](validation.md) | QA → accept → learn | QA, Product Owner |

## Documentation conventions

Each phase doc follows the same structure:

1. **Purpose** — question answered and scope boundary  
2. **Entry / exit criteria** — phase gate  
3. **Sub-processes** — detailed map (expandable over time)  
4. **Meetings & ceremonies**  
5. **Work items & statuses**  
6. **Agents & skills**  
7. **Human gates**  
8. **Deeper docs** — links to ceremonies, workflows, planned sub-process files

Planned sub-process files (create as each area matures):

| Sub-process | Phase | Planned path |
|-------------|-------|--------------|
| Meeting intake | Discovery | `discovery/meeting-intake.md` |
| Spike lifecycle | Discovery | `discovery/spike-lifecycle.md` |
| Backlog refinement | Discovery | `discovery/backlog-refinement-process.md` |
| Delivery admission | Delivery | defined by the composing package |
| Implementation cycle | Delivery | `delivery/implementation-cycle.md` |
| QA verification | Validation | `validation/qa-verification.md` |
| Post-release learning | Validation | `validation/post-release-learning.md` |

## Related

- [gates-index.md](../gates/gates-index.md) — DOD and human gates  
- [Refine Backlog](../../../../skills/flows/refine-backlog/SKILL.md) · [meetings/](../meetings/meeting-definition.md)
