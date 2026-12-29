# Scrum role extensions

Use installed generic roles via package-qualified resource references. Load only the
selected task's [Scrum task policy](../../../docs/scrum/tasks/engineering.md) (or its refinement or backlog sibling) alongside its Assistant Base
role/capability; authoring requests load Assistant Base authoring without Scrum delivery
admission. Facilitation roles for timeboxed processes are added by a composing package.

| Role | Base |
|---|---|
| PO | [Product Owner](../../../agents/product-owner/interface.md) |
| Dev | Senior Developer |
| QA | [Quality role](../../../agents/qa/core.md) |

Discover all shared roles through the [Assistant Base role index](cadence-resource:@cadence-garden/assistant-base:agents-library/library.schema.yaml),
then any additive role index declared by a composing package.
Additive indexes do not replace the dependency roles.
