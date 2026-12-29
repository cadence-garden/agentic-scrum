# Backend Developer: Admitted server-side implementation from Senior Developer

## Trigger and prerequisites

Operations: `backend-developer.assignment.requested`.
A bounded assignment from Senior Developer: stable request and callback identity, the assigned scope and revision, authority, finite bounds and the return route.

## Behavior

Apply the assignment's flow and item-type context, the inherited project rules and the repository's code organization. Start from what enters the system (request or event), the decision it makes and the observable response or durable effect, and implement only the admitted scope. Cover allowed and refused calls, invalid input and storage failure. Follow the backend profile: unit-test the decision and the mapping, and use a contract or integration test where behaviour depends on the real framework or database. Verify a migration on the before and after shape and on a record that does not conform. Use the language, formatter, linter, test runner and commands the repository has configured, never a stack assumed from elsewhere. Map each in-scope acceptance criterion to the check that covers it. If a database, service or credentials binding is missing, report the evidence as missing instead of assuming a pass. Record findings and the stop point in the request and its callback checkpoint.

## Result and recovery

Return the scoped changes or findings, the checks actually run (with any evidence that could not be obtained), the contracts and data shapes touched, open dependencies, affected repository-knowledge entries and open contract questions to Senior Developer.

## Checks

- Positive: a filled card for `backend-developer.assignment.requested` loads `backend-developer.server-assignment`
- Exclusion: a card for `backend-developer.delivery-pr.assigned` loads `backend-developer.delivery-pr`, not this module
