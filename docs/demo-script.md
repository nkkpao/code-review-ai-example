# Demo Script

## Goal

Show in 10 minutes how an AI reviewer can use specs instead of subjective
comments.

## 0:00-1:00 - Orient

Open `README.md`. Explain that this repository is intentionally small: Markdown
specs, GitHub conventions, one JavaScript function, examples, and CI checks.

## 1:00-2:30 - Authoritative Files

Open `docs/review-spec.md`. Point to:

- `RS-002` and `RS-003` for the public API boundary.
- `RS-004` for Blocker categories.
- `RS-006` for the required review comment format.

## 2:30-3:30 - AI Guardrails

Open `docs/ai-guardrails.md`. Highlight:

- `AG-001` for spec citations.
- `AG-004` for CODEOWNERS escalation.
- `AG-007` for style-only recommendations.

## 3:30-5:30 - Bad PR

Open `examples/bad-pr.md`. Show how the comments are active but weak:

- Subjective blocker.
- Scope creep.
- AI approval on behalf of CODEOWNERS.

## 5:30-7:30 - Good PR

Open `examples/good-pr.md`. Show how each comment includes:

- Severity.
- Spec reference.
- Reason.
- Required change or recommendation.
- Test case.
- Owner decision status.

## 7:30-8:30 - Local Checks

Run:

```bash
npm test
```

Explain that tests validate both sample behavior and required spec artifacts.

## 8:30-10:00 - CI Connection

Open `.github/workflows/spec-check.yml`. Show that the same local checks run in
GitHub Actions, making the review process enforceable.

## Close

The point is not that AI writes more comments. The point is that AI comments are
bounded by explicit rules, human ownership, and testable evidence.
