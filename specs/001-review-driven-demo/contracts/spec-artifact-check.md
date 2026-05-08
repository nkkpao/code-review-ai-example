# Contract: Spec Artifact Check

## Purpose

Defines the local and CI structure check that proves required review-driven
development artifacts exist.

## Required Paths

The check must fail if any required path is missing:

- `README.md`
- `docs/review-spec.md`
- `docs/ai-guardrails.md`
- `examples/bad-pr.md`
- `examples/good-pr.md`
- `.github/CODEOWNERS`
- `.github/pull_request_template.md`
- `.github/ISSUE_TEMPLATE/bug_report.md`
- `.github/ISSUE_TEMPLATE/review_spec_gap.md`
- `.github/workflows/spec-check.yml`
- `src/discount.js`
- `tests/discount.test.js`
- `tests/spec-structure.test.js`

## Local Command

```bash
npm test
```

## CI Behavior

- Runs on pull requests and pushes.
- Installs no backend service.
- Runs local tests.
- Fails with a message naming each missing required artifact.

## Pass Criteria

- All required paths exist.
- Sample code tests pass.
- Structure check tests pass.
