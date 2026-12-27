import { Router } from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { customer_name, customer_phone, customer_city, payment_method, promo_code, items, notes } = req.body;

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

    if (!isSupabaseConfigured) {
      return res.status(201).json({
        source: 'sample',
        message: 'Order received (demo mode — connect Supabase to persist)',
        data: { customer_name, customer_phone, total_amount, items }
      });
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([{ customer_name, customer_phone, customer_city, payment_method, total_amount, notes }])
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

    res.status(201).json({ source: 'supabase', data: order });
  } catch (err) {
    next(err);
  }
});

export default router;
