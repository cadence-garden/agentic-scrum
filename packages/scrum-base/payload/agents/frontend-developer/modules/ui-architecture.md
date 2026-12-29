# Frontend Developer: Explicitly requested UI architecture improvement

## Trigger and prerequisites

Operations: `frontend-developer.ui-architecture.requested`.
An assignment from Senior Developer whose scope explicitly requests UI technical debt or UI architecture improvement, with the stated problem, scope, authority, finite bounds and return route. Ordinary UI features and bugs never load this module; it adds no new role and no mandatory call.

## Behavior

Begin with what the code does today. Look only at the parts of the UI that bear on the stated problem: layering, which component owns what, shared building blocks, how state and data flow, routes, styling and tokens. Follow the conventions the repository already uses rather than importing a generic folder or component scheme. Treat the diagnosis and the proposed fix as separate claims, and say where each holds: a flaw in one screen does not prove a flaw across the app, and a wide-reaching proposal needs evidence from everywhere it claims to apply. For each proposal state the problem seen, the target structure, what it depends on, the migration and compatibility risks, the user-visible behavior that must not change, how it will be checked and the first small step worth taking; weigh alternatives only where the choice is real. While refining or describing, return options and open questions and change no code; while carrying out an approved improvement, keep to the admitted scope and record in the repository map only what has been verified or actually built.

## Result and recovery

Return the proposal, or the implemented admitted part with its checks, to Senior Developer; Product Owner owns backlog decisions and Senior Developer owns integration and completion gates.

## Checks

- Positive: a filled card for `frontend-developer.ui-architecture.requested` loads `frontend-developer.ui-architecture`
- Exclusion: a card for `frontend-developer.delivery-pr.assigned` loads `frontend-developer.delivery-pr`, not this module
