import fs from 'node:fs/promises';
import path from 'node:path';

export const outputDir = path.resolve('server', 'output');
export const tempDir = path.resolve('server', 'tmp');

export async function ensureDirs() {
  await fs.mkdir(outputDir, { recursive: true });
  await fs.mkdir(tempDir, { recursive: true });
}

export async function writeText(filePath: string, content: string) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf8');
}
