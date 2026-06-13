# Frostxa Creator AI

Frostxa Creator AI adalah MVP aplikasi web profesional untuk content creator, social media creator, dan affiliate creator. Aplikasi ini membantu membuat ide konten, caption, script video pendek, strategi affiliate, prompt AI, swipe file, kalender posting, dan rencana video otomatis.

## Fitur Utama

- Dashboard SaaS dark mode dengan dummy statistik.
- AI Simulation untuk ide konten, caption, script video, affiliate content, prompt AI, dan swipe file.
- Content Calendar berbasis `localStorage` dengan export/import JSON.
- AI Auto Video Maker dengan Continuity Engine, storyboard editor, stock footage dummy/adapter, subtitle SRT, render queue, dan backend Express + FFmpeg dummy renderer.
- Struktur service siap disambungkan ke OpenAI, Claude, Gemini, Ollama, Pexels, Pixabay, edge-tts, Coqui TTS, Whisper, ComfyUI, dan FFmpeg produksi.
- Dependency dipin ke versi stabil agar lebih aman untuk pemula dan tidak mudah rusak karena perubahan versi `latest`.

## Struktur Folder

```txt
src/
  components/
  data/
  hooks/
  services/
  types/
  utils/
  App.tsx
  main.tsx
  index.css
server/
  index.ts
  routes/
  services/
  utils/
```

## Instalasi di Windows

1. Install Node.js LTS dari <https://nodejs.org>.
2. Optional untuk render MP4: install FFmpeg dan pastikan `ffmpeg` bisa dipanggil dari Command Prompt.
3. Optional untuk voice-over backend: install edge-tts dengan Python:

```bash
pip install edge-tts
```

4. Install dependency project:

```bash
npm install
```

> Catatan: project memakai versi dependency yang dipin di `package.json`, jadi instalasi lebih konsisten di Windows.

## Menjalankan Aplikasi

### Frontend saja

```bash
npm run dev
```

Buka `http://localhost:5173`.

### Frontend + Backend video renderer

Buka dua terminal:

```bash
npm run dev
```

```bash
npm run server
```

Atau jalankan bersamaan:

```bash
npm run dev:all
```

Backend berjalan di `http://localhost:4174` dan Vite akan mem-proxy `/api` ke backend.

## Build Production

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

## Cara Kerja Singkat

- Semua generator utama memakai AI Simulation dari template lokal di `src/services/aiService.ts`.
- Data template swipe file ada di `src/data/templates.ts`.
- Kalender disimpan di browser melalui `localStorage`.
- Auto Video Maker membuat project dengan `src/services/aiVideoPlanner.ts`, lalu bisa export/import JSON.
- Backend Express menerima project video, membuat subtitle SRT, mencoba edge-tts, menyimpan JSON project, dan menjalankan FFmpeg free-first renderer untuk menghasilkan MP4 placeholder yang stabil. Di tahap produksi, renderer ini bisa diganti agar menggabungkan footage pilihan user, voice-over, subtitle burn-in, overlay, dan musik.

## Troubleshooting Umum

### `npm` tidak dikenali
Install Node.js LTS, lalu tutup dan buka ulang terminal.

### Tailwind/PostCSS error setelah install
Project ini memakai Tailwind CSS v3 yang stabil untuk konfigurasi PostCSS klasik. Jika masih error, hapus `node_modules` dan `package-lock.json`, lalu jalankan ulang:

```bash
npm install
```

### Render gagal karena FFmpeg
Pastikan FFmpeg sudah terinstall dan perintah ini berhasil:

```bash
ffmpeg -version
```

### Voice-over tidak keluar
Install edge-tts:

```bash
pip install edge-tts
```

Jika belum terinstall, aplikasi tetap berjalan dengan fallback Browser SpeechSynthesis di sisi frontend (struktur sudah disiapkan).

### Pexels/Pixabay belum menampilkan media asli
Tambahkan API key ke file `.env` jika ingin mengembangkan adapter:

```env
VITE_PEXELS_API_KEY=isi_key_kamu
VITE_PIXABAY_API_KEY=isi_key_kamu
```

Tanpa API key, aplikasi memakai dummy footage agar tetap bisa dicoba gratis.


## Rekomendasi Pengembangan Berikutnya

- Tambahkan adapter AI sungguhan di `src/services/aiService.ts` dengan pilihan provider OpenAI, Claude, Gemini, Ollama, atau LM Studio.
- Tambahkan database ringan seperti SQLite/Prisma jika kalender dan project perlu multi-device.
- Tingkatkan `server/services/renderService.ts` agar memakai footage per scene, audio TTS, subtitle burn-in, transisi, dan watermark brand.
- Tambahkan autentikasi dan billing jika aplikasi akan dijadikan SaaS berbayar.
