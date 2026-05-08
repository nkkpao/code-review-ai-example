# Feature Specification: Review-Driven Demo Repository

**Feature Branch**: `001-review-driven-demo`  
**Created**: 2026-05-08  
**Status**: Draft  
**Input**: User description: "Создай demo repository для доклада \"AI в ревью кода\". Репозиторий должен демонстрировать процесс review-driven development: есть небольшой пример приложения или библиотеки; есть намеренно неоднозначные изменения; есть review specification; есть guardrails для AI reviewer; есть CODEOWNERS; есть шаблоны PR и review checklist; есть плохой PR example и хороший PR example; есть CI checks, которые проверяют наличие spec artifacts; цель — показать, как AI-ревьюер использует спеки, а не просто пишет субъективные комментарии. Не фокусируйся на конкретном tech stack на этом этапе. Опиши что должно быть в репозитории и почему."

## Clarifications

### Session 2026-05-08

- Q: What findings count as Blockers in the demo review process? → A: Blockers are limited to security, correctness, data-loss, forbidden public API changes, missing required spec artifacts, or CODEOWNERS/scope guardrail violations.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Demonstrate Spec-Grounded Review (Priority: P1)

As a talk presenter, I want a compact repository that shows an AI reviewer using
explicit review specifications and guardrails, so the audience can see the
difference between rule-based review and subjective commenting.

**Why this priority**: This is the core value of the repository and must work as
the minimum viable demo.

**Independent Test**: A presenter can open the repository, show the example
application or library, show the review specification, and walk through one PR
where the AI review cites requirements instead of personal preference.

**Acceptance Scenarios**:

1. **Given** a new audience member opens the repository, **When** they follow
   the demo overview, **Then** they can identify the sample application or
   library, the review specification, AI reviewer guardrails, and the intended
   review flow.
2. **Given** a PR example contains an intentionally ambiguous change, **When**
   the AI reviewer evaluates it, **Then** each blocking finding references a
   specific requirement, guardrail, or ownership rule.

---

### User Story 2 - Compare Bad and Good PR Examples (Priority: P2)

As a presenter, I want paired bad and good PR examples, so I can demonstrate how
spec artifacts change review quality and developer behavior.

**Why this priority**: The contrast makes the teaching point visible and easy to
remember.

**Independent Test**: A reviewer can compare both PR examples and explain which
comments are subjective, which are grounded in requirements, and which findings
are blockers versus recommendations.

**Acceptance Scenarios**:

1. **Given** the bad PR example is reviewed, **When** comments are inspected,
   **Then** at least one issue demonstrates missing scope, missing spec
   reference, or subjective severity.
2. **Given** the good PR example is reviewed, **When** comments are inspected,
   **Then** the findings separate blockers from recommendations and include a
   reason plus a test case.

---

### User Story 3 - Enforce Review Artifacts in CI (Priority: P3)

As a maintainer, I want lightweight CI checks that verify required specification
artifacts exist, so the demo reinforces that process rules are enforceable.

**Why this priority**: CI makes the repository credible as a repeatable process,
not just a slide deck.

**Independent Test**: A maintainer can run the checks on a PR example and see a
clear pass or fail when required artifacts are present or missing.

**Acceptance Scenarios**:

1. **Given** a PR example lacks required review artifacts, **When** CI checks
   run, **Then** the check fails with a message naming the missing artifact.
2. **Given** a PR example includes required review artifacts, **When** CI checks
   run, **Then** the check passes without requiring any specific programming
   language or framework.

---

### User Story 4 - Respect Ownership and Scope (Priority: P4)

As a code owner or maintainer, I want the demo to show that AI reviewers do not
make CODEOWNERS decisions or expand review scope, so the audience understands
where AI assistance ends and human authority begins.

**Why this priority**: Ownership and scope guardrails are essential for safe AI
review but can be demonstrated after the primary PR flow.

**Independent Test**: A reviewer can inspect the ownership and checklist
artifacts and point to the exact rule that prevents the AI reviewer from
approving owner-controlled decisions or requiring unrelated fixes.

**Acceptance Scenarios**:

1. **Given** a change touches an owned area, **When** the AI reviewer comments,
   **Then** it requests the appropriate human owner decision instead of deciding
   on behalf of CODEOWNERS.
2. **Given** the AI reviewer notices unrelated cleanup, **When** it reports the
   issue, **Then** it labels the item as a recommendation or out-of-scope note
   unless it is a security, correctness, or data-loss blocker.

### Edge Cases

- A PR changes public behavior without saying whether it is a public API change.
- A PR includes style-only issues alongside a real correctness risk.
- A PR touches an owned area where the reviewer can identify risk but cannot
  make the ownership decision.
- A PR contains an ambiguous requirement where multiple valid interpretations
  exist.
- A CI run has no spec artifacts to inspect.
- A demo participant asks the AI reviewer to fix unrelated code outside review
  scope.
- A finding appears serious but lacks a concrete reproduction path or test case.

## Requirements *(mandatory)*

### Review Scope & Authority *(mandatory)*

- **In Scope**: Repository content that demonstrates review-driven development:
  a small sample application or library, ambiguous change examples, review
  specifications, AI reviewer guardrails, CODEOWNERS, PR templates, review
  checklist templates, bad and good PR examples, and CI checks for required spec
  artifacts.
- **Out of Scope**: Choosing a final programming language, framework, package
  manager, deployment target, production-grade architecture, or complete product
  implementation.
- **Public API Impact**: None for this specification. Future implementation may
  introduce a sample public API only to demonstrate review rules, and any such
  contract must be explicitly documented before reviewers can require changes to
  it.
- **CODEOWNERS/Human Decisions**: The repository must include ownership metadata
  that demonstrates human decision boundaries. AI reviewers may identify when an
  owned area is touched, but must not approve, reject, or override the owner.
- **Blocker Definition**: AI reviewers may mark findings as Blockers only for
  security risks, correctness risks, data-loss risks, public API changes that
  lack explicit specification approval, missing required spec artifacts, or
  CODEOWNERS and scope guardrail violations. All other findings must be labeled
  as Recommendations.

### Functional Requirements

- **FR-001**: Repository MUST include a small sample application or library that
  is understandable in under 10 minutes and rich enough to show a meaningful
  code review.
- **FR-002**: Repository MUST include intentionally ambiguous change examples
  that force the reviewer to consult specifications instead of guessing intent.
- **FR-003**: Repository MUST include a review specification that defines review
  scope, expected behavior, public API boundaries, severity rules, and required
  evidence for findings.
- **FR-004**: Repository MUST include AI reviewer guardrails aligned with the
  project constitution, including public API safety, scope discipline, severity
  classification, CODEOWNERS boundaries, and reason plus test case requirements.
- **FR-005**: Repository MUST include CODEOWNERS or equivalent ownership
  metadata that identifies areas requiring human owner decisions.
- **FR-006**: Repository MUST include PR templates that require authors to link
  the relevant spec artifacts, state scope, identify public API impact, and name
  test evidence.
- **FR-007**: Repository MUST include review checklist templates that require
  reviewers to classify findings as Blocker or Recommendation and cite the
  supporting spec item.
- **FR-008**: Repository MUST include a bad PR example that demonstrates missing
  or weak spec usage, subjective comments, scope creep, or incorrect severity.
- **FR-009**: Repository MUST include a good PR example that demonstrates
  spec-grounded review comments, explicit severity, CODEOWNERS escalation where
  needed, and reason plus test case for proposed changes.
- **FR-010**: Repository MUST include CI checks that verify required spec
  artifacts exist for PR examples and report missing artifacts in language a
  presenter can explain during the talk.
- **FR-011**: Repository MUST include an overview that explains the demo flow,
  what each artifact is for, and why the AI reviewer is expected to rely on
  specs instead of subjective preferences.
- **FR-012**: Repository MUST keep technology choices replaceable at this stage;
  all required artifacts must be describable without committing to a specific
  programming language, framework, or hosting platform.
- **FR-013**: Repository MUST provide at least one ambiguous change where a
  public API concern could be raised only if the spec explicitly defines it.
- **FR-014**: Repository MUST provide at least one example where a style-only
  comment is treated as a recommendation rather than a blocker.
- **FR-015**: Repository MUST provide at least one example where security,
  correctness, or data-loss risk is treated as a blocker.
- **FR-016**: Repository MUST define Blocker examples using only the approved
  blocker categories: security, correctness, data-loss, forbidden public API
  change, missing required spec artifact, or CODEOWNERS/scope guardrail
  violation.

### Key Entities *(include if feature involves data)*

- **Demo Repository**: The complete teaching artifact containing sample code,
  specifications, review examples, CI checks, templates, and documentation.
- **Sample Application or Library**: A compact code artifact used as the review
  target for ambiguous changes.
- **Review Specification**: The source of truth for review scope, expected
  behavior, public API boundaries, severity rules, ownership boundaries, and
  evidence requirements.
- **AI Reviewer Guardrails**: Rules that constrain AI review behavior and map
  findings to explicit specs instead of subjective preference.
- **PR Example**: A prepared change scenario used to demonstrate bad and good
  review behavior.
- **Review Checklist**: A reusable artifact that guides reviewers through
  severity classification, spec citations, ownership checks, and test evidence.
- **CI Spec Artifact Check**: A verification step that confirms required review
  artifacts are present before a PR example is considered ready.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time reader can identify the repository purpose, demo
  flow, sample code, review spec, guardrails, CODEOWNERS, PR examples, and CI
  checks within 10 minutes.
- **SC-002**: At least 90% of blocking findings in the good PR example cite a
  specific requirement, acceptance scenario, ownership rule, or constitution
  principle.
- **SC-003**: The repository includes at least one bad PR example and one good
  PR example that can be compared side by side during a 10-minute talk segment.
- **SC-004**: CI artifact checks fail when a required review specification,
  checklist, or PR metadata artifact is missing and pass when all required
  artifacts are present.
- **SC-005**: Every proposed change in the good PR example includes both a reason
  and a concrete test case.
- **SC-006**: The demo includes at least one blocker caused by security,
  correctness, or data-loss risk and at least one non-blocking style-only
  recommendation.
- **SC-007**: No required section of the repository spec depends on a chosen
  programming language, framework, or runtime.

## Assumptions

- The primary audience is engineers, tech leads, and engineering managers
  attending a talk about AI-assisted code review.
- The repository is a teaching artifact, not a production application.
- The sample application or library will stay intentionally small so the review
  process remains the focus.
- PR examples may be represented as branches, patch files, markdown walkthroughs,
  or fixtures as long as the comparison is clear.
- CI checks are intended to validate process artifacts, not to prove full
  product correctness.
- The existing constitution is the authority for AI reviewer behavior.
