# Contract: Repository Structure

## Purpose

Defines the root-level repository layout for the minimal static demo.

## Required Layout

```text
README.md
package.json
docs/
├── review-spec.md
└── ai-guardrails.md
examples/
├── bad-pr.md
└── good-pr.md
src/
└── discount.js
tests/
├── discount.test.js
└── spec-structure.test.js
.github/
├── CODEOWNERS
├── pull_request_template.md
├── ISSUE_TEMPLATE/
│   ├── bug_report.md
│   └── review_spec_gap.md
└── workflows/
    └── spec-check.yml
```

## Authoritative Files

- `.specify/memory/constitution.md`: highest-level AI review governance.
- `specs/001-review-driven-demo/spec.md`: feature requirements and success
  criteria.
- `docs/review-spec.md`: primary demo-time review specification.
- `docs/ai-guardrails.md`: operational AI reviewer rules.
- `.github/CODEOWNERS`: human ownership boundaries.

## Forbidden Without Approval

- Changing the sample public API documented in `docs/review-spec.md`.
- Reclassifying style-only findings as Blockers.
- Removing required spec artifacts or CI checks.
- Making AI examples decide on behalf of CODEOWNERS.
- Expanding the demo into a backend or hosted application.
