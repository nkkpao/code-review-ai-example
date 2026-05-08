# Quickstart: Review-Driven Demo Repository

## Goal

Implement a minimal static repository that demonstrates AI review grounded in
specifications, guardrails, ownership, and tests.

## Build Order

1. Create the root documentation:
   - `README.md`
   - `docs/review-spec.md`
   - `docs/ai-guardrails.md`
2. Add GitHub conventions:
   - `.github/CODEOWNERS`
   - `.github/pull_request_template.md`
   - `.github/ISSUE_TEMPLATE/bug_report.md`
   - `.github/ISSUE_TEMPLATE/review_spec_gap.md`
3. Add the sample JavaScript code:
   - `src/discount.js`
   - `tests/discount.test.js`
4. Add the PR examples:
   - `examples/bad-pr.md`
   - `examples/good-pr.md`
5. Add structure validation:
   - `tests/spec-structure.test.js`
   - `.github/workflows/spec-check.yml`
   - `package.json`

## Local Validation

```bash
npm test
```

Expected result:

- Sample code tests pass.
- Required artifact structure check passes.

## Demo Script

1. Open `README.md` and show the artifact map.
2. Open `docs/review-spec.md` and identify authoritative requirements.
3. Open `docs/ai-guardrails.md` and show blocker categories.
4. Compare `examples/bad-pr.md` and `examples/good-pr.md`.
5. Run `npm test` to show local checks.
6. Show `.github/workflows/spec-check.yml` to connect local checks to CI.

## Planning Guardrails

- Do not add a backend.
- Do not introduce framework setup.
- Keep the code sample small enough to understand quickly.
- Keep review examples tied to requirement IDs and guardrail IDs.
- Treat CODEOWNERS decisions as human-owned.
