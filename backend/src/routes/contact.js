import { Router } from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: 'name and message are required.' });
    }

    if (!isSupabaseConfigured) {
      return res.status(201).json({
        source: 'sample',
        message: 'Contact message received (demo mode)',
        data: { name, email, phone, message }
      });
    }

    const { data, error } = await supabase
      .from('contact_messages')
      .insert([{ name, email, phone, message }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ source: 'supabase', data });
  } catch (err) {
    next(err);
  }
});

export default router;
