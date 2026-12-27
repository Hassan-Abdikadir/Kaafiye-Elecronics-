import { Router } from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = Router();
const SAMPLE_ORDERS = [];

router.get('/', async (_req, res, next) => {
  try {
    if (!isSupabaseConfigured) {
      return res.json({ source: 'sample', data: SAMPLE_ORDERS });
    }

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ source: 'supabase', data });
  } catch (err) {
    next(err);
  }
});

router.get('/track/:code', async (req, res, next) => {
  try {
    const code = String(req.params.code || '').replace('#', '').toUpperCase();
    if (!isSupabaseConfigured) {
      const found = SAMPLE_ORDERS.find(
        (o) => String(o.order_code || o.id).toUpperCase() === code
      );
      if (!found) return res.status(404).json({ error: 'Order not found' });
      return res.json({ source: 'sample', data: found });
    }

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .or(`id.eq.${code},notes.ilike.%${code}%`)
      .limit(1)
      .single();

    if (error) return res.status(404).json({ error: 'Order not found' });
    res.json({ source: 'supabase', data });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const {
      order_code,
      customer_name,
      customer_phone,
      customer_city,
      payment_method,
      promo_code,
      items,
      notes
    } = req.body;

    if (!customer_name || !customer_phone || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: 'customer_name, customer_phone, and at least one item are required.'
      });
    }

    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.unit_price || 0) * Number(item.quantity || 1),
      0
    );
    const discount = String(promo_code || '').trim().toUpperCase() === 'KAAFIYE10'
      ? Math.round(subtotal * 0.1)
      : 0;
    const total_amount = Math.max(0, subtotal - discount);
    const generatedCode = order_code || `KF-${Math.floor(100000 + Math.random() * 900000)}`;

    if (!isSupabaseConfigured) {
      const created = {
        id: generatedCode,
        order_code: generatedCode,
        customer_name,
        customer_phone,
        customer_city: customer_city || 'Mogadishu',
        payment_method: payment_method || 'EVC Plus',
        total_amount,
        status: 'pending',
        items,
        created_at: new Date().toISOString()
      };
      SAMPLE_ORDERS.unshift(created);
      return res.status(201).json({ source: 'sample', data: created });
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([{
        customer_name,
        customer_phone,
        customer_city,
        payment_method,
        total_amount,
        notes: notes ? `${generatedCode} | ${notes}` : generatedCode
      }])
      .select()
      .single();

    if (orderError) throw orderError;

    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      unit_price: item.unit_price
    }));

    const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
    if (itemsError) throw itemsError;

    res.status(201).json({ source: 'supabase', data: { ...order, order_code: generatedCode } });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const valid = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!valid.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    if (!isSupabaseConfigured) {
      const idx = SAMPLE_ORDERS.findIndex((o) => o.id === id || o.order_code === id);
      if (idx === -1) return res.status(404).json({ error: 'Order not found' });
      SAMPLE_ORDERS[idx].status = status;
      return res.json({ source: 'sample', data: SAMPLE_ORDERS[idx] });
    }

    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json({ source: 'supabase', data });
  } catch (err) {
    next(err);
  }
});

export default router;
