import { Router } from 'express';
import type { VideoProject } from '../../src/types/video';
import { renderVideo } from '../services/renderService';
import { validateContinuity } from '../services/continuityService';
import { searchStockMediaServer } from '../services/stockMediaService';

const router = Router();

router.post('/render', async (req, res) => {
  const project = req.body as VideoProject;
  const job = await renderVideo(project);
  res.json(job);
});

router.post('/continuity-check', (req, res) => res.json(validateContinuity(req.body as VideoProject)));
router.get('/stock', async (req, res) => res.json(await searchStockMediaServer(String(req.query.q || 'creator content'))));

export default router;
