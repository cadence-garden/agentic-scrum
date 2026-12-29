# Scrum Gardener: Scrum issue intake

## Trigger and prerequisites

Operations: `issue.intake`. Requires `intake-routes`.
One or more backlog item references (a number, `#number`, a key such as `ABC-123`, or an item link), with or without a named Flow, and the project's bound tracker actions. Without a bound tracker, name the missing binding and stop.

## Behavior

1. **Read the item.** Through the project's bindings read the item (`item.get`), its complete thread (`comment.list`) and its children: type, status, labels, assignee, iteration or sprint, parent, `Dev:` child Tasks, linked changes and the latest contributions. Resolve the current sprint and the user's identity through the project's own bindings.
2. **Match the state to a route.** Take the first row of the intake routes whose state matches. The route names the Flow; the Flow's own definition is the authority on its entry conditions. A route is **clear** only when every entry condition the Flow states is verified from the item itself; one missing condition makes it **likely**. Check with `npm run gardener -- skills` that the Flow is installed and ready.
3. **Act.**
   - Clear: say in one line what you found and which Flow it calls for, then hand it to its owner (`npm run gardener -- role <owner> --skill <skill>`) with the item named. Ask nothing more.
   - Likely: one question that names the item, what you see, the Flow and the one missing piece, for example: "ITEM-123 is a bug in this sprint, assigned to you, with its investigation, a Dev Task and no open questions; only the status is not In Progress. Should I move it to In Progress and fix it through to a pull request?"
   - No route: summarize the state in a few lines and offer the two or three nearest Flows.
   - A Flow named in the request (the route's `requested`): hand the item to it only when the item's state matches that Flow's route. Otherwise say in a few lines what the state is and which entry condition of the requested Flow it does not meet, and hand off nothing.
4. **Several items:** decide each, group those that call for the same Flow into one handoff when that Flow takes several named items, and ask once for all likely ones.
5. **Record** the decision in the run with the item state read as the rationale.

## Result and recovery

Return the item, the observed entry conditions, the chosen Flow and its owner, plus the handoff reference or the one missing decision; for a closed item, its outcome. Unresolved authority, conflicting state or a missing binding goes on Process Gardener's question card with the evidence and the decision needed.

## Checks

- Positive: backlog item references with no instruction load `scrum-gardener.issue-intake` and its required `scrum-gardener.intake-routes`
- Positive: a request that names a Flow and an item ("refine issue #12") loads the intake; an item that is not ready for refinement is reported with its state and handed to no Flow
- Exclusion: a greeting, or a request that names no backlog item, loads no intake module
