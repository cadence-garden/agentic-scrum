# Workflow gates index

> **Source of truth:** [definition-of-done.md](../../platform/definition-of-done.md)\
> **Process:** [process-definition.md](../process-definition.md)  
> **Product phases:** [phase-definition.md](../phases/phase-definition.md)  
> **Human gates:** [backlog-issue-flow.md — Human review gates](../backlog-issue-flow.md#human-review-gates-summary)

Exit criteria per workflow transition. Work does not advance until DOD is met or PO documents an exception.

## Human approval gates (by product phase)

| Phase | Gate | Blocks | Approver |
|-------|------|--------|----------|
| Ideation | G-I3 | Research commission | PO |
| Discovery | G2–G4 | Spike → `Delivery / Ready` | PO / team |
| Delivery | G5–G8 | Delivery admission → QA handoff | Team / Dev / Reviewer |
| Validation | G9 | `Delivery / Done` | QA |

## Human approval gates (detailed)

| Gate | Phase | Blocks | Approver |
|------|-------|--------|----------|
| G1 | Discovery | process-meeting-notes | PO (optional) |
| G2 | Discovery | Spike investigation | PO / team |
| G3 | Discovery | Epic/story creation | PO |
| G4 | Discovery | `Delivery / Ready` | PO (+ team comments) |
| G5 | Delivery | Delivery admission | Team |
| G6 | Delivery | `Delivery / In Progress` | Dev + QA |
| G7 | Delivery | Implementation start | PO / Dev |
| G8 | Delivery | Merge / QA handoff | Reviewer |
| G9 | Validation | `Delivery / Done` | QA |

| Transition | DOD section | Primary gate owner |
|------------|-------------|-------------------|
| Meeting → Research | [Research](../../platform/definition-of-done.md#research) | PO Researcher |
| Research → PO decision | [Product Assessment](../../platform/definition-of-done.md#product-assessment) | Product Owner |
| PO → Spike created | [Spike Proposal](../../platform/definition-of-done.md#spike-proposal) | Spike Coordinator |
| Spike complete | [Spike](../../platform/definition-of-done.md#spike) | Spike Coordinator / PO |
| Spike → Epic | [Epic](../../platform/definition-of-done.md#epic) | Backlog Curator |
| Epic → Stories | [Story Ready](../../platform/definition-of-done.md#story-ready) | Backlog Curator |
| Story → Implementation complete | [Story Implementation](../../platform/definition-of-done.md#story-implementation-complete) | Senior Developer |
| Story → QA | [QA Sign-off](../../platform/definition-of-done.md#qa-sign-off) | QA |
| Release ship | [Release](../../platform/definition-of-done.md#release) | Human release owner of the composing process |

See [Scrum process policy](../../policy.md) for the common vocabulary and responsibilities.
