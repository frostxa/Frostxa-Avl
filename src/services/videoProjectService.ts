import type { VideoProject } from '../types/video';
import { loadStorage, saveStorage } from '../utils/storage';
const KEY = 'frostxa-video-projects';
export const videoProjectService = {
  all: () => loadStorage<VideoProject[]>(KEY, []),
  save: (project: VideoProject) => { const next = [project, ...videoProjectService.all().filter((x) => x.id !== project.id)]; saveStorage(KEY, next); return next; },
  replaceAll: (projects: VideoProject[]) => saveStorage(KEY, projects)
};
