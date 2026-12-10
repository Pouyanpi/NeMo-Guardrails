import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('.', import.meta.url));
for (const name of ['check-content', 'generate-responses', 'gateway-system-context']) {
  execFileSync('mmdc', ['-i', join(directory, `${name}.mmd`),
    '-o', join(directory, `${name}.png`),
    '-c', join(directory, 'mermaid-config.json'), '-b', 'white', '-w', '1000', '-s', '2'],
  { stdio: 'inherit' });
}
