import { useRef, useState } from 'react';
import { platforms, presetNiches } from '../data/templates';
import { useToast } from '../hooks/useToast';
import { generateVideoProject, toSrt } from '../services/aiVideoPlanner';
import { videoProjectService } from '../services/videoProjectService';
import type { Language, Platform } from '../types';
import type { VideoProject, VideoProjectInput, VideoRatio, VideoStyle, VisualStyle, VoiceStyle } from '../types/video';
import { downloadText, readJsonFile } from '../utils/storage';
import RenderProgress from './RenderProgress';
import StockMediaPicker from './StockMediaPicker';
import StoryboardEditor from './StoryboardEditor';
import Toast from './Toast';
import { OutputBox, Section } from './ui';
import VideoPreview from './VideoPreview';
import VoiceSelector from './VoiceSelector';

const defaultVideoInput: VideoProjectInput = {
  title: 'Lampu LED meja belajar untuk fokus malam',
  niche: 'Gadget',
  platform: 'TikTok Affiliate',
  duration: '30 detik',
  style: 'Problem-solution',
  productName: 'Lampu LED meja belajar',
  productBenefits: 'cahaya 3 mode, hemat listrik, desain minimalis',
  targetAudience: 'pelajar dan pekerja WFH',
  affiliateLink: 'https://contoh.link/affiliate',
  language: 'Bahasa Indonesia',
  voiceStyle: 'Wanita natural',
  visualStyle: 'Marketplace product style',
  ratio: '9:16'
};

export default function AutoVideoMaker() {
  const [form, setForm] = useState<VideoProjectInput>(defaultVideoInput);
  const [project, setProject] = useState<VideoProject>();
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast, showToast } = useToast();

  const set = <K extends keyof VideoProjectInput>(key: K, value: VideoProjectInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const generate = () => {
    if (!form.title.trim()) {
      showToast({ message: 'Judul/topik video wajib diisi.', tone: 'warning' });
      return;
    }

    const nextProject = generateVideoProject(form);
    setProject(nextProject);
    videoProjectService.save(nextProject);
    showToast({ message: 'Storyboard dan Continuity Engine berhasil dibuat.', tone: 'success' });
  };

  const render = async () => {
    if (!project) return;

    const pending = {
      id: crypto.randomUUID(),
      status: 'processing' as const,
      progress: 35,
      logs: ['Mengirim project ke backend...', 'FFmpeg renderer akan memakai dummy clip jika footage belum dipilih.']
    };

    setProject({ ...project, render: pending });

    try {
      const response = await fetch('/api/videos/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project)
      });

      if (!response.ok) throw new Error(`Backend mengembalikan status ${response.status}.`);
      const renderJob = await response.json();
      setProject({ ...project, render: renderJob });
      showToast({ message: 'Render job selesai diproses backend.', tone: renderJob.status === 'completed' ? 'success' : 'warning' });
    } catch (error) {
      setProject({
        ...project,
        render: {
          ...pending,
          status: 'failed',
          progress: 100,
          logs: [...pending.logs, error instanceof Error ? error.message : 'Backend belum aktif. Jalankan npm run server.']
        }
      });
      showToast({ message: 'Render gagal. Pastikan backend dan FFmpeg aktif.', tone: 'error' });
    }
  };

  const importProject = async (file?: File) => {
    if (!file) return;

    try {
      const importedProject = await readJsonFile<VideoProject>(file);
      if (!importedProject.scenes?.length) throw new Error('File project tidak memiliki scenes.');
      setProject(importedProject);
      showToast({ message: 'Project video berhasil diimport.', tone: 'success' });
    } catch (error) {
      showToast({ message: error instanceof Error ? error.message : 'Import project gagal.', tone: 'error' });
    }
  };

  const finalPlan = project
    ? `${project.finalVideoPlan}\n\nStoryboard:\n${project.storyboard}\n\nShot list:\n${project.shotList.join('\n')}\n\nVoice-over:\n${project.voiceOverScript}\n\nSubtitle SRT:\n${project.subtitles}\n\nCTA:\n${project.cta}\n\nHashtag:\n${project.hashtags.join(' ')}`
    : '';

  return (
    <Section
      title="AI Auto Video Maker"
      subtitle="MVP video pendek otomatis: storyboard, continuity engine, stock finder, subtitle, render queue, export/import project JSON, dan FFmpeg backend."
    >
      <Toast toast={toast} />
      <div className="grid gap-5 xl:grid-cols-[1fr_1.1fr]">
        <div className="card grid gap-3 md:grid-cols-2">
          <label className="md:col-span-2">
            <span className="label">Judul/topik video</span>
            <input className="field" value={form.title} onChange={(event) => set('title', event.target.value)} />
          </label>
          <label>
            <span className="label">Niche</span>
            <select className="field" value={form.niche} onChange={(event) => set('niche', event.target.value)}>
              {presetNiches.map((niche) => (
                <option key={niche}>{niche}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Platform</span>
            <select className="field" value={form.platform} onChange={(event) => set('platform', event.target.value as Platform)}>
              {platforms.map((platform) => (
                <option key={platform}>{platform}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Durasi</span>
            <select className="field" value={form.duration} onChange={(event) => set('duration', event.target.value as VideoProjectInput['duration'])}>
              {['15 detik', '30 detik', '60 detik'].map((duration) => (
                <option key={duration}>{duration}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Gaya video</span>
            <select className="field" value={form.style} onChange={(event) => set('style', event.target.value as VideoStyle)}>
              {['Edukasi', 'Review produk', 'Storytelling', 'Soft selling', 'Hard selling', 'Viral TikTok', 'Affiliate product', 'Problem-solution'].map((style) => (
                <option key={style}>{style}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Nama produk</span>
            <input className="field" value={form.productName} onChange={(event) => set('productName', event.target.value)} />
          </label>
          <label>
            <span className="label">Keunggulan produk</span>
            <input className="field" value={form.productBenefits} onChange={(event) => set('productBenefits', event.target.value)} />
          </label>
          <label>
            <span className="label">Target audience</span>
            <input className="field" value={form.targetAudience} onChange={(event) => set('targetAudience', event.target.value)} />
          </label>
          <label>
            <span className="label">Link affiliate</span>
            <input className="field" value={form.affiliateLink} onChange={(event) => set('affiliateLink', event.target.value)} />
          </label>
          <label>
            <span className="label">Bahasa</span>
            <select className="field" value={form.language} onChange={(event) => set('language', event.target.value as Language)}>
              <option>Bahasa Indonesia</option>
              <option>English</option>
            </select>
          </label>
          <label>
            <span className="label">Voice style</span>
            <VoiceSelector value={form.voiceStyle} onChange={(value: VoiceStyle) => set('voiceStyle', value)} />
          </label>
          <label>
            <span className="label">Visual style</span>
            <select className="field" value={form.visualStyle} onChange={(event) => set('visualStyle', event.target.value as VisualStyle)}>
              {['Clean modern', 'Cinematic', 'Marketplace product style', 'Dark premium', 'Bright product ads', 'UGC style', 'Faceless content'].map((style) => (
                <option key={style}>{style}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Video ratio</span>
            <select className="field" value={form.ratio} onChange={(event) => set('ratio', event.target.value as VideoRatio)}>
              {['9:16', '1:1', '16:9'].map((ratio) => (
                <option key={ratio}>{ratio}</option>
              ))}
            </select>
          </label>
          <button className="btn md:col-span-2" onClick={generate} type="button">
            Generate Storyboard
          </button>
        </div>

        <VideoPreview project={project} />
      </div>

      {project ? (
        <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="card">
            <div className="mb-4 flex flex-wrap gap-2">
              <button className="btn-secondary" onClick={() => downloadText('frostxa-video-project.json', JSON.stringify(project, null, 2), 'application/json')} type="button">
                Export Project JSON
              </button>
              <button className="btn-secondary" onClick={() => fileRef.current?.click()} type="button">
                Import JSON
              </button>
              <button className="btn" onClick={render} type="button">
                Render MP4 via Backend
              </button>
              <input ref={fileRef} hidden type="file" accept="application/json" onChange={(event) => importProject(event.target.files?.[0])} />
            </div>
            <StoryboardEditor
              scenes={project.scenes}
              onChange={(scenes) =>
                setProject({
                  ...project,
                  scenes,
                  storyboard: scenes.map((scene) => `Scene ${scene.sceneNumber}: ${scene.purpose} — ${scene.visualDescription}`).join('\n'),
                  shotList: scenes.map((scene) => `${scene.sceneNumber}. ${scene.visualDescription} (${scene.duration}s)`),
                  voiceOverScript: scenes.map((scene) => scene.narration).join(' '),
                  subtitles: toSrt(scenes)
                })
              }
            />
          </div>
          <div className="space-y-5">
            <OutputBox title="Final Video Plan + Subtitle SRT" filename="frostxa-video-plan.txt" content={finalPlan} />
            <StockMediaPicker query={project.stockRecommendations[0] || project.input.niche} />
            <RenderProgress job={project.render} />
          </div>
        </div>
      ) : null}
    </Section>
  );
}
