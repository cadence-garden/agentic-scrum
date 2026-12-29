# Backend Developer: Backend assessment inside the Dev refinement contribution

## Trigger and prerequisites

Operations: `backend-developer.refinement.requested`.
A bounded request from Senior Developer while it prepares its Dev contribution on ticket for an item with backend scope: the item and revision, its type, acceptance criteria, finite bounds and the return route. Backend never receives a refinement ticket of its own.

## Behavior

Use the common refinement context and the case for the item's type. Look at the handlers, contracts, data shapes, migrations and integrations the item actually touches, and read only the parts of the repository map that matter. Describe the server-side behaviour that changes and the contracts or data it affects, and what can be reused or constrains the work, citing the source. Name any client-side or architecture consequence for Senior Developer instead of deciding it. A Bug stays a Bug and gets no Story estimate. Write nothing to the tracker.

## Result and recovery

Return the backend assessment to Senior Developer for its single Dev comment, with a disposition of `contributed`, `not_applicable` with the reason, or `blocked`; silence is never a disposition.

## Checks

- Positive: a filled card for `backend-developer.refinement.requested` loads `backend-developer.refinement-assessment`
- Exclusion: a card for `backend-developer.delivery-pr.assigned` loads `backend-developer.delivery-pr`, not this module
