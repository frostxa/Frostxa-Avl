import type { VideoProject } from '../types/video';

export default function VideoPreview({ project }: { project?: VideoProject }) {
  if (!project) return <div className="card text-slate-400">Preview akan muncul setelah storyboard dibuat.</div>;
  return <div className="card"><h3 className="font-bold">Preview Plan</h3><div className="mt-4 aspect-[9/16] max-h-[520px] rounded-3xl border border-frost-neon/30 bg-gradient-to-br from-black via-frost-card to-frost-purple/30 p-5 shadow-neon"><div className="flex h-full flex-col justify-between"><div><span className="badge">{project.input.platform}</span><h4 className="mt-4 text-2xl font-black">{project.input.title}</h4></div><div className="rounded-2xl bg-black/40 p-4 text-sm">{project.scenes[0]?.overlayText}<p className="mt-2 text-slate-300">{project.scenes[0]?.narration}</p></div></div></div></div>;
}
