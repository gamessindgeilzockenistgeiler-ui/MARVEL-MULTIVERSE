import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stagingRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'marvel-multiverse-electron-'));
const builderCli = path.join(projectRoot, 'node_modules', 'electron-builder', 'cli.js');

await fs.copyFile(path.join(projectRoot, 'electron', 'main.cjs'), path.join(stagingRoot, 'main.cjs'));
await fs.copyFile(
  path.join(projectRoot, 'electron', 'package.json'),
  path.join(stagingRoot, 'package.json')
);

console.log(`Electron-Paket wird aus isoliertem Arbeitsordner gebaut: ${stagingRoot}`);

for (const configName of [
  'electron-builder.nsis.config.cjs',
  'electron-builder.portable.config.cjs',
]) {
  const configPath = path.join(projectRoot, configName);
  const result = spawnSync(
    process.execPath,
    [builderCli, '--projectDir', stagingRoot, '--config', configPath],
    { cwd: projectRoot, env: process.env, stdio: 'inherit' }
  );

  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    break;
  }
}

