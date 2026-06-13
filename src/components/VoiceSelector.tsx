import type { VoiceStyle } from '../types/video';
export default function VoiceSelector({ value, onChange }: { value: VoiceStyle; onChange: (v: VoiceStyle) => void }) {
  return <select className="field" value={value} onChange={(e) => onChange(e.target.value as VoiceStyle)}>{['Pria natural','Wanita natural','Enerjik','Santai','Profesional'].map((x) => <option key={x}>{x}</option>)}</select>;
}
