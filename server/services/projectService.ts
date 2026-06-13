import path from 'node:path';
import type { VideoProject } from '../../src/types/video';
import { outputDir, writeText } from '../utils/fileUtils';

export async function saveProject(project: VideoProject) {
  const file = path.join(outputDir, `${project.id}.json`);
  await writeText(file, JSON.stringify(project, null, 2));
  return file;
}
