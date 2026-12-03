import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const viteBin = isWin ? 'npx.cmd' : 'npx';

const api = spawn(process.execPath, ['--no-warnings', 'server/index.mjs'], {
  stdio: 'inherit',
});

const vite = spawn(viteBin, ['vite'], {
  stdio: 'inherit',
  shell: isWin,
});

function shutdown(code = 0) {
  if (!api.killed) api.kill();
  if (!vite.killed) vite.kill();
  process.exit(code);
}

api.on('exit', (code) => {
  if (code && code !== 0) shutdown(code);
});

vite.on('exit', (code) => {
  shutdown(code ?? 0);
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
