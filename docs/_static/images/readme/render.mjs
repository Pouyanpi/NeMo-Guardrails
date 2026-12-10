import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('.', import.meta.url));
const architecture = readFileSync(new URL('../../../run-rails/using-gateway/architecture/index.mdx', import.meta.url), 'utf8');
const context = architecture.split('## System Context\n')[1]?.match(/```mermaid\n([\s\S]*?)```/);
if (!context) throw new Error('Gateway System Context diagram not found');

const temporary = mkdtempSync(join(tmpdir(), 'guardrails-readme-diagrams-'));
try {
  const gateway = join(temporary, 'gateway-system-context.mmd');
  writeFileSync(gateway, context[1] + '\n    style Proxy fill:#f1f8e6,stroke:#76b900,stroke-width:2px\n');
  for (const [name, input] of [
    ['check-content', join(directory, 'check-content.mmd')],
    ['generate-responses', join(directory, 'generate-responses.mmd')],
    ['gateway-system-context', gateway],
  ]) {
    execFileSync('mmdc', ['-i', input, '-o', join(directory, `${name}.png`),
      '-c', join(directory, 'mermaid-config.json'), '-b', 'white', '-w', '1400', '-s', '2'], { stdio: 'inherit' });
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
