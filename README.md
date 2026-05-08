# AI Code Review Demo

This repository is a compact demo for the talk "AI in Code Review". It shows
how review-driven development can keep an AI reviewer grounded in explicit
specifications instead of subjective comments.

## Demo Flow

1. Read the authoritative files and review rules.
2. Inspect the intentionally ambiguous discount example.
3. Compare the bad and good PR examples.
4. Run local checks with `npm test`.
5. Show the GitHub Actions workflow that enforces required review artifacts.

## Artifact Map

- [Review specification](docs/review-spec.md): primary demo-time review rules.
- [AI guardrails](docs/ai-guardrails.md): operational rules for AI reviewers.
- [Bad PR example](examples/bad-pr.md): subjective and weakly grounded review.
- [Good PR example](examples/good-pr.md): spec-grounded review comments.
- [Demo script](docs/demo-script.md): 10-minute presenter walkthrough.
- [Sample code](src/discount.js): tiny public API used by the review examples.
- [Local tests](tests/): behavior and artifact structure checks.

## Authoritative Files

Review decisions must cite one or more of these files:

- `.specify/memory/constitution.md`
- `specs/001-review-driven-demo/spec.md`
- `docs/review-spec.md`
- `docs/ai-guardrails.md`
- `.github/CODEOWNERS`

## Local Validation

```bash
npm test
```

Expected result: sample code tests pass and all required spec artifacts exist.

Last verified locally:

```text
npm test
2 test files passed
```

## Recommended Talk Order

1. Open this README and orient the audience.
2. Open `docs/review-spec.md` and identify authoritative requirements.
3. Open `docs/ai-guardrails.md` and show blocker categories.
4. Compare `examples/bad-pr.md` with `examples/good-pr.md`.
5. Run `npm test`.
6. Open `.github/workflows/spec-check.yml` and connect local checks to CI.
