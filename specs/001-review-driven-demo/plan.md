# Implementation Plan: Review-Driven Demo Repository

**Branch**: `001-review-driven-demo` | **Date**: 2026-05-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-review-driven-demo/spec.md`

## Summary

Build a minimal static demo repository for the talk "AI in Code Review". The
repository will show review-driven development through a small JavaScript code
example, Markdown review specifications, GitHub review conventions, prepared bad
and good PR examples, and CI checks that verify required spec artifacts exist.
There is no backend, no deployment target, and no product architecture beyond
the demo materials needed to teach spec-grounded AI review.

## Technical Context

**Language/Version**: JavaScript running on current LTS Node.js; TypeScript may be introduced only if it does not add build complexity  
**Primary Dependencies**: Node.js standard library and package scripts; avoid runtime dependencies  
**Storage**: Static repository files only; no database or persistent service storage  
**Testing**: Local Node.js test runner for the sample code plus a structure check script for required artifacts  
**Target Platform**: GitHub repository and local developer machine  
**Project Type**: Static documentation-first demo repository with a tiny library-style code sample  
**Performance Goals**: First-time readers can understand the demo flow within 10 minutes; local checks complete quickly enough for live demo use  
**Constraints**: No backend, no hosted service, no framework-specific application shell, Markdown remains the authoritative format for specs  
**Scale/Scope**: One small code sample, two PR examples, one review specification, one AI guardrails document, GitHub templates, CODEOWNERS, one GitHub Actions workflow

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Specification Authority**: PASS. `docs/review-spec.md` will be the primary
  review specification, with `docs/ai-guardrails.md` and the constitution as
  supporting authorities. Good PR comments must cite requirement IDs or
  guardrail IDs.
- **Public API Safety**: PASS. The sample library public surface will be defined
  in `docs/review-spec.md`; examples will demonstrate that public API changes
  require explicit spec approval.
- **Scope Discipline**: PASS. PR templates and review checklists will require
  declared scope and out-of-scope notes. Examples will include a recommendation
  for unrelated cleanup rather than a blocker.
- **Severity Discipline**: PASS. Blockers are limited to security, correctness,
  data-loss, forbidden public API changes, missing required spec artifacts, and
  CODEOWNERS/scope guardrail violations.
- **Ownership Boundaries**: PASS. `.github/CODEOWNERS` will mark documentation,
  sample code, and workflow ownership. AI review examples will escalate owner
  decisions instead of making them.
- **Evidence and Testability**: PASS. Good PR comments will include Severity,
  Spec Reference, Reason, Required Change or Recommendation, Test Case, and
  Owner Decision Needed fields.

## Project Structure

### Documentation (this feature)

```text
specs/001-review-driven-demo/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── review-comment-format.md
│   ├── spec-artifact-check.md
│   └── repository-structure.md
└── tasks.md
```

### Source Code (repository root)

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

**Structure Decision**: Use a single static repository layout. Markdown files
hold the review policy and examples; JavaScript provides a tiny review target;
Node.js tests and GitHub Actions verify both behavior and required artifact
structure. This keeps the demo small enough for a talk and avoids backend
complexity.

## Complexity Tracking

No constitution violations or complexity exceptions are required.

## Phase 0: Research Summary

See [research.md](./research.md). Key decisions:

- Use JavaScript with Node.js standard test runner to keep local execution simple.
- Use Markdown for authoritative review artifacts.
- Use GitHub-native CODEOWNERS, PR template, issue templates, and Actions.
- Use prepared Markdown PR examples instead of requiring real remote PRs.

## Phase 1: Design Summary

See [data-model.md](./data-model.md) and contracts:

- [review-comment-format.md](./contracts/review-comment-format.md)
- [spec-artifact-check.md](./contracts/spec-artifact-check.md)
- [repository-structure.md](./contracts/repository-structure.md)

Quickstart for implementation and validation is in [quickstart.md](./quickstart.md).

## Post-Design Constitution Check

- **Specification Authority**: PASS. Contracts define citation format and
  authoritative files.
- **Public API Safety**: PASS. Review spec will define the sample public API and
  forbidden changes without approval.
- **Scope Discipline**: PASS. PR template and examples encode scope boundaries.
- **Severity Discipline**: PASS. Blocker categories are explicit in spec and
  contracts.
- **Ownership Boundaries**: PASS. CODEOWNERS is required by repository contract.
- **Evidence and Testability**: PASS. Review comment contract requires reason
  and test case for each proposed change.
