import path from 'node:path';
import { spawn } from 'node:child_process';
import { tempDir } from '../utils/fileUtils';

export async function generateVoiceOver(text: string, jobId: string) {
  const output = path.join(tempDir, `${jobId}.mp3`);
  try {
    await runEdgeTts(text, output);
    return { path: output, mode: 'edge-tts' };
  } catch {
    return { path: '', mode: 'browser-speech-fallback', note: 'edge-tts belum tersedia. Frontend bisa memakai Browser SpeechSynthesis sebagai fallback.' };
  }
}

function runEdgeTts(text: string, output: string) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn('edge-tts', ['--text', text, '--write-media', output]);
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? resolve() : reject(new Error(`edge-tts exited ${code}`)));
  });
}
