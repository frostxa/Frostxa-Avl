import { spawn } from 'node:child_process';

export function runFfmpeg(args: string[]) {
  return new Promise<string>((resolve, reject) => {
    const child = spawn('ffmpeg', args);
    let log = '';
    child.stderr.on('data', (d) => { log += d.toString(); });
    child.stdout.on('data', (d) => { log += d.toString(); });
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? resolve(log) : reject(new Error(log || `ffmpeg exited ${code}`)));
  });
}
