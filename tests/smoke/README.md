# Smoke tests

Deterministic tests of the installed product: the Gardener in a composed Agentic Scrum garden and
the Product Owner, Scrum Master Assistant, Senior Developer and QA.

- **The garden** is installed from the four packed tarballs.
- **No outside effects.** `git`, `gh` and `npm` are replaced by a program that notes the call and
  refuses it (`fake-program.cjs`). Tracker writes reach a recording Publisher.
- **No silent changes.** The project files are compared before and after.

The CI `composition` job runs these on every pull request, in all four repositories. To run them
locally:

```
SMOKE_TARBALLS=<dir with the four packed tarballs> node --test "tests/smoke/*.test.cjs"
```

Without `SMOKE_TARBALLS` the tests are skipped. These files are not in the npm package; the pack
test checks that.
