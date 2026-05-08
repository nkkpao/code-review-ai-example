# Contract: Review Comment Format

## Purpose

Defines the required shape of AI reviewer comments used in the good PR example
and review checklist.

## Format

Each substantive review comment must use this structure:

```markdown
**Severity**: Blocker | Recommendation
**Spec Reference**: <RS/AG/FR/SC/CODEOWNERS/constitution reference>
**Reason**: <observable risk or requirement gap>
**Required Change or Recommendation**: <specific action>
**Test Case**: <manual or automated validation step>
**Owner Decision Needed**: Yes - <owner role> | No
```

## Rules

- `Severity` must be either `Blocker` or `Recommendation`.
- `Blocker` is allowed only for security, correctness, data-loss, forbidden
  public API change, missing required spec artifact, or CODEOWNERS/scope
  guardrail violation.
- `Spec Reference` must cite an authoritative file or requirement ID.
- `Reason` must explain the user-visible, reviewer-visible, or process risk.
- `Test Case` must be concrete enough to run or translate into a test.
- `Owner Decision Needed` must be `Yes` when the comment touches a CODEOWNERS
  decision or explicit maintainer authority.
