# Fullstack Developer: Fullstack assessment inside the Dev refinement contribution

## Trigger and prerequisites

Operations: `fullstack-developer.refinement.requested`.
A bounded request from Senior Developer while it prepares its Dev contribution on ticket for an item with fullstack scope: the item and revision, its type, acceptance criteria, finite bounds and the return route. Fullstack never receives a refinement ticket of its own.

## Behavior

Use the common refinement context and the case for the item's type. Look at the user path, the client-server contract and the server behaviour the item actually touches, and read only the parts of the repository map that matter. Describe what changes on each side and in the contract between them, and what can be reused or constrains the work, citing the source. Say which part belongs to Frontend or Backend scope so Senior Developer can assign it. A Bug stays a Bug and gets no Story estimate. Write nothing to the tracker.

## Result and recovery

Return the fullstack assessment to Senior Developer for its single Dev comment, with a disposition of `contributed`, `not_applicable` with the reason, or `blocked`; silence is never a disposition.

## Checks

- Positive: a filled card for `fullstack-developer.refinement.requested` loads `fullstack-developer.refinement-assessment`
- Exclusion: a card for `fullstack-developer.assignment.requested` loads `fullstack-developer.cross-stack-assignment`, not this module
