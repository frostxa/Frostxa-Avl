import type { VideoScene } from '../types/video';
import SceneCard from './SceneCard';

export default function StoryboardEditor({ scenes, onChange }: { scenes: VideoScene[]; onChange: (scenes: VideoScene[]) => void }) {
  const update = (scene: VideoScene) => onChange(scenes.map((x) => x.id === scene.id ? scene : x));
  return <div className="space-y-3">{scenes.map((scene) => <SceneCard key={scene.id} scene={scene} onChange={update} />)}</div>;
}
