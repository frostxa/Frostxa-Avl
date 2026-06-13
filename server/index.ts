import express from 'express';
import cors from 'cors';
import path from 'node:path';
import videoRoutes from './routes/videoRoutes';
import { ensureDirs, outputDir } from './utils/fileUtils';

const app = express();
const port = Number(process.env.PORT || 4174);

app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use('/renders', express.static(outputDir));
app.use('/api/videos', videoRoutes);
app.get('/api/health', (_req, res) => res.json({ ok: true, name: 'Frostxa Creator AI backend' }));

ensureDirs().then(() => {
  app.listen(port, () => console.log(`Frostxa backend running on http://localhost:${port}`));
});
