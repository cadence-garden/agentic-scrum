# Question Router: Route open questions (`discovery-open-questions-route`)

## Trigger and prerequisites

Operations: `discovery-open-questions-route`, `question-router.route.requested`.
Skill `discovery-open-questions-route` on card `route-open-questions-card`, received from Product Owner (`po-question-route-direct-v1`) or Refinement Coordinator (`questions-respondent-route-v1`, while it runs Answer Questions `discovery-backlog-questions-resolve`). Required: `question_set` (stable references with source passages and source issues), `process_profile`, `return_destination`, `provenance`, `information_needed` per question and `route_configuration`; plus the Request ID, a finite budget and an attempt cap. `known_facts` may be explicitly empty; `placement_authority` and `checkpoint_ref` are optional. A missing required field returns the card unexecuted with the field names.

## Behavior

Follow [`discovery-open-questions-route`](../../../skills/question-router/discovery-open-questions-route/SKILL.md). Check input integrity only (stable reference, readable source, no duplicate, known profile); do not select, filter or reorder the caller's questions. Resolve the owner of each affected domain from the ownership map and attributable decisions and say what each owner can answer. Name a person by their looked-up tracker handle; a question to them in an issue or PR comment tags that handle (the requester included), other mentions stay plain names, and no role label is printed next to a person. Apply the default route the selected profile declares; without a declared addition use the process-neutral domain route. Compose any authorized placement for Publisher; never write it yourself.

## Result and recovery

Return `routes[]` aligned to the input: per question `routed`, `partial`, `gap` or `invalid_input:<reason>`, with respondents and evidence, the route or opportunity, proposed versus verified placements, the gap and the checkpoint, correlated to the Request ID. Unclear domain ownership goes to Product Owner; an unresolved route or repeated hop goes to the Gardener.

## Checks

- Positive: a filled card for `discovery-open-questions-route` (Recommend, for each open question a caller delivers, the evidenced area owner who can answer it and the route the selected process profile allows, or return the ownership gap) loads `question-router.route-open-questions`
- Exclusion: a request outside this role's owned capabilities loads no module of this role
