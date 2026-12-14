// Supervisor entrypoint for SillyDev.
// Runs the bot as a child process and restarts it automatically if it exits
// for any reason (gateway connect timeouts, crashes, node restarts), with a
// growing backoff so an outage cannot hammer Discord.
import { spawn } from 'node:child_process';

const MAX_BACKOFF_MS = 60_000;
let attempt = 0;
let stopping = false;
let child = null;

function startBot() {
  if (stopping) return;
  child = spawn(process.execPath, ['src/index.js', 'bot'], {
    stdio: 'inherit',
    cwd: import.meta.dirname,
  });
  console.log(`[boot] bot process started (pid ${child.pid})`);

  child.on('error', (error) => {
    console.error(`[boot] spawn error: ${error.message}`);
  });

  child.on('exit', (code, signal) => {
    if (stopping) return;
    attempt += 1;
    const wait = Math.min(10_000 * attempt, MAX_BACKOFF_MS);
    console.log(
      `[boot] bot exited (code=${code} signal=${signal}) — restarting in ${Math.round(wait / 1000)}s (attempt ${attempt})`,
    );
    setTimeout(startBot, wait);
  });
}

function shutdown() {
  stopping = true;
  if (child && !child.killed) child.kill();
  process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

startBot();
