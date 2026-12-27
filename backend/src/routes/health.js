import { Router } from 'express';
import { isSupabaseConfigured } from '../config/supabase.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'kaafiye-electronics-api',
    database: isSupabaseConfigured ? 'supabase-connected' : 'not-configured',
    timestamp: new Date().toISOString()
  });
});

export default router;
