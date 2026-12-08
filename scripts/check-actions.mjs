#!/usr/bin/env node
// .github/workflows/*.yml の uses: が40桁SHAでピン留めされているか検証する
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const workflowsDir = join(process.cwd(), '.github', 'workflows');
const files = readdirSync(workflowsDir).filter(f => /\.ya?ml$/.test(f));
const shaPattern = /@[0-9a-f]{40}(\s|$|#)/;

const violations = [];
for (const file of files) {
  const lines = readFileSync(join(workflowsDir, file), 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) return;
    const m = trimmed.match(/^(?:-\s*)?uses:\s*([^\s#]+)/);
    if (!m) return;
    const ref = m[1];
    if (ref.startsWith('./') || ref.startsWith('docker://')) return;
    if (!shaPattern.test(ref)) {
      violations.push(`${file}:${idx + 1} "${ref}" は40桁コミットSHAでピン留めしてください`);
    }
  });
}

if (violations.length > 0) {
  console.error(violations.join('\n'));
  process.exit(1);
}
console.log(`actions:check OK (${files.length} workflow files)`);
