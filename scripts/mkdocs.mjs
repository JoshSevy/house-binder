import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const windows = process.platform === 'win32';
const bootstrapPython = windows ? 'python' : 'python3';
const localPython = join(root, '.venv', windows ? 'Scripts' : 'bin', windows ? 'python.exe' : 'python');
const [command, ...args] = process.argv.slice(2);

function run(executable, commandArgs) {
  const result = spawnSync(executable, commandArgs, { cwd: root, stdio: 'inherit' });
  if (result.error) {
    console.error(`Could not start ${executable}: ${result.error.message}`);
  }
  return result.status ?? 1;
}

if (command === 'setup') {
  if (!existsSync(localPython)) {
    const status = run(bootstrapPython, ['-m', 'venv', '.venv']);
    if (status !== 0) {
      console.error(`Install Python 3 with pip and venv, and make ${bootstrapPython} available on PATH.`);
      process.exit(status);
    }
  }
  process.exit(run(localPython, ['-m', 'pip', 'install', '-r', 'requirements.txt']));
}

if (!existsSync(localPython)) {
  console.error('MkDocs setup is missing. Run npm run setup first.');
  process.exit(1);
}

const dependencies = spawnSync(
  localPython,
  ['-c', 'import mkdocs, material'],
  { cwd: root, encoding: 'utf8' },
);
if (dependencies.status !== 0) {
  console.error(dependencies.error?.message || dependencies.stderr.trim() || 'Could not load MkDocs.');
  console.error('Run npm run setup to install the documentation dependencies.');
  process.exit(1);
}

process.exit(run(localPython, ['-m', 'mkdocs', command, ...args]));
