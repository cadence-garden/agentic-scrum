# QA — Issue refinement

**Input:** actual issue type, description/AC, linked Epic/Spike decisions,
applicable specifications/design, and Dev input if present.

Check that AC express intended behavior and can be examined. Resolve answers from
available context first. Compare Dev's proposal with agreed requirements; a
proposed implementation cannot silently replace those requirements.

For functional Stories, derive executable scenarios from agreed expectations:
preconditions, user actions, observable outcomes and requirement/specification
links. Cover material errors, permission and regression paths. Link applicable
UI behavior specifications and their component-library references; avoid copying
every component's specification into the Story.

For Chores/nonfunctional work, use observable technical/operational outcomes and
agreed constraints; do not force an interface journey onto internal work. For
Spike, Epic or Bug use the corresponding role case instead.

Return the caller's QA refinement comment with scenarios, evidence references and
meaningful gaps/questions. Suggest AC changes for human review; refinement itself
does not edit specifications or the issue body. Preserve this basis for later test
planning. QA estimation eligibility follows declared process policy.

Selected process behavior is authoritative in the [process policy contract](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md).
