import type { RenderJob } from '../types/video';
export default function RenderProgress({ job }: { job?: RenderJob }) {
  if (!job) return null;
  return <div className="card"><div className="flex justify-between"><b>Render Queue</b><span className="badge">{job.status}</span></div><div className="mt-4 h-3 rounded-full bg-white/10"><div className="h-3 rounded-full bg-gradient-to-r from-frost-neon to-frost-purple" style={{ width: `${job.progress}%` }} /></div><pre className="mt-3 whitespace-pre-wrap rounded-xl bg-black/30 p-3 text-xs text-slate-300">{job.logs.join('\n')}</pre>{job.outputUrl && <a className="btn mt-3 inline-block" href={job.outputUrl}>Download MP4</a>}</div>;
}
