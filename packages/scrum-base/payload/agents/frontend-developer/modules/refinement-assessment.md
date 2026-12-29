# Frontend Developer: Frontend assessment inside the Dev refinement contribution

## Trigger and prerequisites

Operations: `frontend-developer.refinement.requested`.
A bounded request from Senior Developer while it prepares its Dev contribution on ticket for an item with frontend scope: the item and revision, its type, acceptance criteria, attached designs, finite bounds and the return route. Frontend never receives a refinement ticket of its own.

## Behavior

Use the common refinement context and the case for the item's type. Look at the components, tokens, states, navigation and designs the item actually touches, and read only the parts of the repository map that matter. Describe what the user will see change and what can be reused or constrains the work, citing the source. Say whether a design is missing or exists but cannot be opened; for internal work do not invent a visual change. A Bug stays a Bug and gets no Story estimate. Write nothing to the tracker.

## Result and recovery

Return the frontend assessment to Senior Developer for its single Dev comment, with a disposition of `contributed`, `not_applicable` with the reason, or `blocked`; silence is never a disposition.

## Checks

- Positive: a filled card for `frontend-developer.refinement.requested` loads `frontend-developer.refinement-assessment`
- Exclusion: a card for `frontend-developer.delivery-pr.assigned` loads `frontend-developer.delivery-pr`, not this module
