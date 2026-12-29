---
instance:
  id: process-root
  type: process
  parent: null
---

# PLO Process definition (root)

> **Start here (operators):** [Product Flow](../policy.md) — discovery meeting → complete story
> **Related:** [Scrum policy](../policy.md) — process vocabulary and responsibilities\
> **Agents:** [Scrum role touchpoints](../platform/agent-roster-matrix.md)
> **Deep reference:** [process-policy.md](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md)

## Core definition

What counts as core, and when a new core template is justified:
[core-definition.md](cadence-resource:@cadence-garden/assistant-base:docs/process/core-definition.md).

## Purpose

Documents **how work flows** in this Product Lifecycle Organization across four **product phases** (Ideation → Discovery → Delivery → Validation), mapped to Agile/Scrum ceremonies, PLO agents, workflows, and Definition of Done gates.

Agents run **asynchronously** on artifacts (GitHub issues, repo files). Ceremonies are **human-scheduled** events that produce or consume artifacts; agents process those artifacts before and after ceremonies.

## Agile/Scrum ↔ PLO mapping

| Scrum concept | PLO equivalent | Primary documentation |
|---------------|----------------|---------------------|
| Product Backlog | Spikes, Epics, Stories, Icebox | [issue taxonomy](issue-taxonomy.md) |
| Admitted delivery work | Stories and Tasks admitted by the composing package | [break-down-stories](../../../skills/flows/break-down-stories/SKILL.md) |
| Backlog refinement | [Refine Backlog](../../../skills/flows/refine-backlog/SKILL.md) | Refinement event |
| Discovery intake | Meeting → Research | PO Researcher (`discovery-po-meeting-*-research`) |
| Definition of Ready | Story Ready DOD | [gates-index](gates/gates-index.md) |
| Definition of Done | Per-stage DOD | [definition-of-done.md](../platform/definition-of-done.md) |

## Product phases (primary model)

Four phases are the **documentation source of truth**. Each has a detailed process map; sub-process docs deepen over time.

| Phase | Question | Doc |
|-------|----------|-----|
| **1. Ideation** | What opportunity should we explore? | [ideation.md](phases/ideation.md) |
| **2. Discovery** | What should we build; is it ready for the team? | [discovery.md](phases/discovery.md) |
| **3. Delivery** | How do we build and ship? | [delivery.md](phases/delivery.md) |
| **4. Validation** | Does it work; did we learn enough? | [validation.md](phases/validation.md) |

**Index:** [phases/phase-definition.md](phases/phase-definition.md)

## Legacy workflow phases (roster / PO config)

[agent-roster.yaml](cadence-resource:@cadence-garden/assistant-base:.cadence/roster.example.yaml) and the PO role configuration still use Discovery / Product Definition / Delivery / Post Release. Map to product phases via [phase-definition — Legacy mapping](phases/phase-definition.md#legacy-mapping-agent-roster--po-config).

| Legacy phase | Product phase(s) |
|--------------|------------------|
| Discovery | Ideation + Discovery |
| Product Definition | Discovery |
| Delivery | Delivery |
| Post Release | Validation |


## Canonical backlog flow

**[Product Flow](../policy.md)** — happy path from discovery meeting to story **`Delivery / Done`**. Start here.

Extended models (branches, gates, legacy names): [process-policy.md](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md) · [backlog-issue-flow.md](backlog-issue-flow.md)

Supporting docs:

| Doc | Purpose |
|-----|---------|
| [status-workflow.md](status-workflow.md) | workflow status transitions per work item type |
| [skills-architecture.md](cadence-resource:@cadence-garden/assistant-base:docs/process/skills-architecture.md) | Shared execution contract |
| [agent-status-permissions.md](agent-status-permissions.md) | **Per-role allowed status transitions** |
| [process-policy.md](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md) | **Bug content split** — QA writes the report, Dev comments the investigation |
| [role-references.md](cadence-resource:@cadence-garden/assistant-base:docs/process/role-references.md) | Role reference contract |
| [skill-naming.md](cadence-resource:@cadence-garden/assistant-base:docs/process/skill-naming.md) | Naming convention |

## Documentation tree

| Area | Path | Content |
|------|------|---------|
| **Product phases** | [phases/](phases/phase-definition.md) | Ideation, Discovery, Delivery, Validation |
| **Backlog flow** | [backlog-issue-flow.md](backlog-issue-flow.md) | Cross-phase canonical scenario (7 stages) |
| Refinement event | [Refine Backlog](../../../skills/flows/refine-backlog/SKILL.md) | Backlog refinement (timeboxed events come from the composing package) |
| Meetings | [meetings/](meetings/meeting-definition.md) | Discovery, Dev planning, stakeholder sync |
| Workflow handoffs | [Backlog flow](backlog-issue-flow.md) | Process stages, responsibilities and handoffs |
| Gates | [gates/gates-index.md](gates/gates-index.md) | DOD exit criteria per transition |

## Human + agent collaboration model

1. **Humans** schedule ceremonies, approve gates, and own strategic decisions.
2. **Agents** produce structured artifacts (research, spikes, stories, code, QA notes) between ceremonies.
3. **Skills** (`/delivery-dev-story-ship`, etc.) encode repeatable agent workflows; every provider write in them is a request to Publisher, which alone runs the write Skills such as `crud-issue-story`.
4. **GitHub** is the task store; status transitions reflect workflow gates.

## Related

- [Project configuration contract](cadence-resource:@cadence-garden/assistant-base:terraforming/project-layer.md)
- [Role Configuration Pattern](cadence-resource:@cadence-garden/assistant-base:agents-library/docs/role-configuration-pattern.md)
