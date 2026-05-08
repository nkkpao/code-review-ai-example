# Research: Review-Driven Demo Repository

## Decision: Static documentation-first repository

**Rationale**: The talk is about AI review behavior, not application
architecture. A static repository with Markdown specifications, GitHub metadata,
prepared examples, and a tiny code sample keeps the audience focused on the
review process.

**Alternatives considered**:
- Full web application: rejected because backend/frontend concerns would distract
  from review-driven development.
- Library-only repository: rejected because it would not demonstrate GitHub PR,
  issue, CODEOWNERS, and workflow conventions as clearly.

## Decision: JavaScript sample with Node.js tests

**Rationale**: JavaScript can be read by a broad engineering audience and tested
locally with the Node.js standard library. This avoids build tooling and keeps
the demo runnable during a talk.

**Alternatives considered**:
- TypeScript: useful for API contracts, but a compiler step adds setup that is
  not needed for the first demo.
- Python: readable, but the user explicitly allowed TypeScript or JavaScript and
  GitHub Actions plus Node.js keeps the structure check simple.

## Decision: Markdown as authoritative review specification format

**Rationale**: Markdown is easy to inspect in GitHub PRs and lets the AI reviewer
cite requirement IDs, guardrail IDs, and checklist IDs without custom tooling.

**Alternatives considered**:
- JSON/YAML policy files: easier to parse, but less useful as teaching material.
- Generated docs: rejected because source-of-truth ambiguity would undermine the
  demo.

## Decision: GitHub-native process artifacts

**Rationale**: CODEOWNERS, pull request templates, issue templates, and GitHub
Actions are recognizable conventions. They demonstrate how AI review guardrails
fit into normal repository workflows.

**Alternatives considered**:
- Custom review runner: rejected because it would make the demo about tooling.
- External CI service: rejected because GitHub Actions is enough for structure
  checks and requires no additional account.

## Decision: Prepared Markdown PR examples

**Rationale**: `examples/bad-pr.md` and `examples/good-pr.md` are stable,
portable, and easy to present. They can include expected comments, citations,
and teaching notes without requiring remote GitHub PR state.

**Alternatives considered**:
- Real branches only: useful later, but harder to inspect in a standalone talk.
- Screenshots: rejected because they are harder to review, diff, and maintain.
