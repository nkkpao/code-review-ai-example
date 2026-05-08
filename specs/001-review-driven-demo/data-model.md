# Data Model: Review-Driven Demo Repository

## Demo Repository

**Purpose**: Complete teaching artifact for review-driven development.

**Fields**:
- `overview`: README that explains the demo flow and artifact map.
- `authoritativeReviewSpec`: `docs/review-spec.md`.
- `aiGuardrails`: `docs/ai-guardrails.md`.
- `sampleCode`: small JavaScript module under `src/`.
- `tests`: local runnable tests under `tests/`.
- `githubConventions`: CODEOWNERS, PR template, issue templates, workflow.
- `examples`: bad and good PR walkthroughs under `examples/`.

**Validation rules**:
- All required artifacts must exist.
- README must point readers to the review spec, guardrails, examples, and local
  checks.
- The repository must remain runnable without backend services.

## Review Specification

**Purpose**: Primary authority for expected behavior and review criteria.

**Fields**:
- `requirementId`: stable IDs such as `RS-001`.
- `scope`: what AI reviewers may evaluate.
- `publicApiBoundary`: sample API surface and forbidden unapproved changes.
- `blockerCategories`: approved blocker categories.
- `commentFormat`: required review comment fields.
- `authoritativeFiles`: files that reviewers may cite.

**Validation rules**:
- Every blocker example must cite at least one requirement or guardrail ID.
- Public API changes must be marked as forbidden unless explicitly approved by
  the review spec.

## AI Guardrail

**Purpose**: Operational rules for the AI reviewer.

**Fields**:
- `guardrailId`: stable IDs such as `AG-001`.
- `rule`: required or forbidden reviewer behavior.
- `reason`: why the rule exists.
- `example`: short compliant or non-compliant review behavior.

**Validation rules**:
- Guardrails must map to constitution principles.
- Guardrails must separate Blockers from Recommendations.

## PR Example

**Purpose**: Demonstrate review outcomes.

**Fields**:
- `exampleType`: `bad` or `good`.
- `scenario`: ambiguous change being reviewed.
- `changedFiles`: files the example claims to touch.
- `reviewComments`: expected AI review comments.
- `teachingPoint`: what the presenter should highlight.

**Validation rules**:
- Bad example must show weak or missing spec usage.
- Good example must include citations, severity, reason, test case, and owner
  decision status.

## Review Comment

**Purpose**: Structured AI reviewer output.

**Fields**:
- `severity`: `Blocker` or `Recommendation`.
- `specReference`: requirement, guardrail, CODEOWNERS, or constitution citation.
- `reason`: observable risk or requirement gap.
- `action`: required change for blockers or suggested improvement for
  recommendations.
- `testCase`: concrete validation step.
- `ownerDecisionNeeded`: `Yes` or `No`, with owner role when yes.

**Validation rules**:
- Blockers must use only approved blocker categories.
- Every proposed change must include a reason and a test case.
- CODEOWNERS decisions must be escalated rather than made by AI.

## CI Spec Artifact Check

**Purpose**: Verify the process artifacts that make AI review spec-grounded.

**Fields**:
- `requiredPaths`: list of required files and directories.
- `checkResult`: pass/fail.
- `failureMessage`: missing path or invalid artifact reason.

**Validation rules**:
- Must fail when `docs/review-spec.md`, `docs/ai-guardrails.md`,
  `.github/CODEOWNERS`, PR template, examples, or workflow are missing.
- Must be runnable locally and in GitHub Actions.
