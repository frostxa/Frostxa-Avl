import type { VideoProject } from '../../src/types/video';

export function validateContinuity(project: VideoProject) {
  return project.scenes.map((scene, index) => ({
    scene: scene.sceneNumber,
    ok: Boolean(scene.narration && scene.visualDescription && scene.continuityNote),
    note: index === 0 ? 'Scene pembuka menetapkan hook.' : `Scene ${scene.sceneNumber} terhubung dari scene ${scene.sceneNumber - 1}: ${scene.continuityNote}`
  }));
}
