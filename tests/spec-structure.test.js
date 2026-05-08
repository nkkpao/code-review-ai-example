const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..');

const requiredPaths = [
  'README.md',
  'docs/review-spec.md',
  'docs/ai-guardrails.md',
  'examples/bad-pr.md',
  'examples/good-pr.md',
  '.github/CODEOWNERS',
  '.github/pull_request_template.md',
  '.github/ISSUE_TEMPLATE/bug_report.md',
  '.github/ISSUE_TEMPLATE/review_spec_gap.md',
  '.github/workflows/spec-check.yml',
  'src/discount.js',
  'tests/discount.test.js',
  'tests/spec-structure.test.js',
];

test('required review-driven demo artifacts exist', () => {
  const missing = requiredPaths.filter((relativePath) => {
    return !fs.existsSync(path.join(repoRoot, relativePath));
  });

  assert.deepEqual(missing, [], `Missing required artifacts: ${missing.join(', ')}`);
});

test('authoritative review docs expose stable IDs', () => {
  const reviewSpec = fs.readFileSync(path.join(repoRoot, 'docs/review-spec.md'), 'utf8');
  const guardrails = fs.readFileSync(path.join(repoRoot, 'docs/ai-guardrails.md'), 'utf8');

  assert.match(reviewSpec, /RS-001/);
  assert.match(reviewSpec, /RS-010/);
  assert.match(guardrails, /AG-001/);
  assert.match(guardrails, /AG-008/);
});
