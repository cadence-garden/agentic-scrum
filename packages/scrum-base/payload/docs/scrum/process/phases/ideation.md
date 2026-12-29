---
instance:
  id: ideation
  type: process
  parent: phase-definition.md
---

# Phase 1 — Ideation

> **Parent:** [phase-definition.md](phase-definition.md)  
> **Next phase:** [Discovery](discovery.md)

## Purpose

**Question:** *What opportunity or problem should we explore?*

Ideation captures **raw human input** before structured backlog work. Outputs are scripts, notes, and alignment artifacts — not yet Spikes, Epics, or Stories.

## Entry criteria

- New idea, stakeholder question, market signal, or strategic initiative
- No structured backlog item required to start

## Exit criteria (phase gate)

| Criterion | Evidence |
|-----------|----------|
| **Meeting script** exists | Transcript, facilitator notes, or structured doc from a discovery session |
| **Or** research brief commissioned | PO explicitly routes to PO Researcher with scoped questions |
| PO confirms intake is accurate | Optional at MVP; recommended before Discovery automation |

**Handoff:** Meeting Coordinator has Publisher create the Meeting Notes task or research task → [Discovery phase](discovery.md).

## Sub-processes

### 1.1 — Opportunity framing

| | |
|---|---|
| **Trigger** | Executive question, customer signal, internal hypothesis |
| **Who** | PO, stakeholders |
| **Output** | Problem statement draft, open questions list |
| **Human gate** | None |

### 1.2 — Stakeholder alignment

| | |
|---|---|
| **Trigger** | Ongoing portfolio or priority discussion |
| **Who** | PO, executives |
| **Ceremony** | [Stakeholder sync](../meetings/stakeholder-sync.md) |
| **Output** | Prioritization notes; candidates for discovery sessions |
| **Human gate** | PO confirms themes to explore |

### 1.3 — Discovery session (ideation meeting)

| | |
|---|---|
| **Trigger** | Framed opportunity ready for structured discussion |
| **Who** | PO, stakeholders, facilitator |
| **Ceremony** | [Discovery meeting](../meetings/discovery-meeting.md) |
| **Output** | **Meeting script** — transcript or structured notes |
| **Human gate** | Facilitator confirms script completeness |

> **Naming note:** The *Discovery meeting* runs in the **Ideation** phase. It produces the script that **feeds** the Discovery phase intake (Meeting Notes task).

### 1.4 — Research commission (optional branch)

| | |
|---|---|
| **Trigger** | Script surfaces unknowns needing evidence before spikes |
| **Who** | Product Owner → PO Researcher |
| **Skills** | `discovery-po-meeting-*-research` through the PO Researcher |
| **Output** | Research brief / research task |
| **Human gate** | PO approves research scope |

## Work items

| Type | List | Status at exit |
|------|------|----------------|
| — (no GitHub backlog item yet) | — | — |
| Research task (if commissioned) | Research / Meeting Inputs | `Refinement / Ready` |

## Agents & skills

| Sub-process | Agent | Skill | Status |
|-------------|-------|-------|--------|
| 1.2 | Product Owner | — | Manual |
| 1.3 | Meeting Coordinator (post-meeting) | `summarize-transcripts` → Publisher (`crud-issue`) (Meeting Notes) | **Exists** — starts Discovery |
| 1.4 | PO Researcher | `discovery-po-meeting-*-research` | **Exists** |

## Human gates

| Gate | Sub-process | Required? | Approver |
|------|-------------|-----------|----------|
| G-I1 | 1.2 | Optional | PO |
| G-I2 | 1.3 | Recommended | Facilitator / PO |
| G-I3 | 1.4 | **Yes** | PO |

## Deeper docs (planned)

| Doc | Status |
|-----|--------|
| `ideation/stakeholder-alignment.md` | Planned |
| `ideation/discovery-session-facilitation.md` | Planned |

## Related

- [Discovery phase](discovery.md) — begins at Meeting Notes creation  
- [backlog-issue-flow — Stage 1.1–1.2](../backlog-issue-flow.md#stage-1--discovery--intake)
