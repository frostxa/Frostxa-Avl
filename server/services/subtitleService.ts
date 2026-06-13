import type { VideoScene } from '../../src/types/video';

export function generateSrt(scenes: VideoScene[]) {
  let cursor = 0;
  return scenes.map((scene, i) => {
    const start = cursor;
    const end = cursor + scene.duration;
    cursor = end;
    return `${i + 1}\n${fmt(start)} --> ${fmt(end)}\n${scene.narration}\n`;
  }).join('\n');
}

export function generateVtt(scenes: VideoScene[]) {
  return `WEBVTT\n\n${generateSrt(scenes).replaceAll(',', '.')}`;
}

function fmt(sec: number) {
  const hh = String(Math.floor(sec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss},000`;
}
