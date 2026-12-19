---
name: sm-docs-maintain
description: >-
  scrum-master-assistant — maintain the documentation this role owns. Entry point for
  `docs-role-maintain` with role=scrum-master-assistant. Level: L3. Parent flow: docs-agent-maintain.
---

# scrum-master-assistant — maintain docs

**Behaviour:** [`docs-role-maintain`](cadence-resource:@cadence-garden/assistant-base:skills/operations/maintain-role-docs/SKILL.md) — one template, parameterised by role.

| Parameter | Value |
|-----------|-------|
| `role` | `scrum-master-assistant` |

This file is an entry point, not a procedure. Role-specific checks belong in the
role's manifest under `documentation.audit_extras`, never here — a copy of the
procedure per role is what this collapse removed.

Context routing: [sm-docs-maintain](cadence-resource:@cadence-garden/agentic-scrum:docs/scrum/sprints/entry.md).
