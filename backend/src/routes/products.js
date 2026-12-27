import { Router } from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = Router();

const SAMPLE_PRODUCTS = [
  { id: 1, category_slug: 'mobiles', icon_type: 'phone', name: 'Smartphone Pro 5G', specs: '256GB · 8GB RAM · Camera 108MP', price: 420, old_price: 480, accent_color: '#e10600' },
  { id: 2, category_slug: 'mobiles', icon_type: 'phone', name: 'Smartphone Lite', specs: '128GB · 6GB RAM · 5000mAh battery', price: 145, old_price: 0, accent_color: '#2563eb' },
  { id: 3, category_slug: 'mobiles', icon_type: 'phone', name: 'Smartphone Max', specs: '512GB · 12GB RAM · Screen 6.8"', price: 690, old_price: 760, accent_color: '#7c3aed' },
  { id: 4, category_slug: 'laptops', icon_type: 'laptop', name: 'Laptop Business 14"', specs: 'Core i5 · 16GB · 512GB SSD', price: 480, old_price: 540, accent_color: '#e10600' },
  { id: 5, category_slug: 'laptops', icon_type: 'laptop', name: 'Laptop Gaming 16"', specs: 'Core i7 · 32GB · 1TB SSD', price: 1150, old_price: 0, accent_color: '#7c3aed' },
  { id: 6, category_slug: 'laptops', icon_type: 'laptop', name: 'Laptop Student 15"', specs: 'Core i3 · 8GB · 256GB SSD', price: 290, old_price: 330, accent_color: '#0d9488' },
  { id: 7, category_slug: 'home-tv', icon_type: 'tv', name: 'Smart TV 55" 4K', specs: '4K UHD · WiFi · HDMI x3', price: 390, old_price: 450, accent_color: '#f97316' },
  { id: 8, category_slug: 'home-tv', icon_type: 'fridge', name: 'Double-Door Fridge', specs: '300L · Energy saver', price: 340, old_price: 0, accent_color: '#e10600' },
  { id: 9, category_slug: 'solar', icon_type: 'solar', name: 'Home Solar Kit', specs: 'Panel + Battery + Inverter', price: 560, old_price: 640, accent_color: '#e10600' },
  { id: 10, category_slug: 'solar', icon_type: 'solar', name: 'Solar Panel 200W', specs: 'Mono · Waterproof', price: 95, old_price: 0, accent_color: '#e10600' },
  { id: 11, category_slug: 'other', icon_type: 'head', name: 'Headphones Wireless', specs: '40 hours · Noise cancel', price: 45, old_price: 60, accent_color: '#e10600' },
  { id: 12, category_slug: 'other', icon_type: 'watch', name: 'Smart Watch', specs: 'Health and calls', price: 38, old_price: 0, accent_color: '#2563eb' },
  { id: 13, category_slug: 'other', icon_type: 'game', name: 'Gaming Controller', specs: 'Wireless · Vibration', price: 29, old_price: 35, accent_color: '#e10600' }
];

router.get('/', async (req, res, next) => {
  try {
    const { category, q } = req.query;

    if (!isSupabaseConfigured) {
      let data = SAMPLE_PRODUCTS;
      if (category && category !== 'all') {
        data = data.filter((p) => p.category_slug === category);
      }
      if (q) {
        const term = String(q).toLowerCase();
        data = data.filter(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            p.specs.toLowerCase().includes(term)
        );
      }
      return res.json({ source: 'sample', data });
    }

    let query = supabase
      .from('products')
      .select('id, category_slug, icon_type, name, specs, price, old_price, accent_color, image_url, in_stock')
      .eq('in_stock', true)
      .order('id', { ascending: true });

    if (category && category !== 'all') {
      query = query.eq('category_slug', category);
    }
    if (q) {
      query = query.or(`name.ilike.%${q}%,specs.ilike.%${q}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    res.json({ source: 'supabase', data });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!isSupabaseConfigured) {
      const product = SAMPLE_PRODUCTS.find((p) => p.id === id);
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.json({ source: 'sample', data: product });
    }

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) return res.status(404).json({ error: 'Product not found' });
    res.json({ source: 'supabase', data });
  } catch (err) {
    next(err);
  }
});

export default router;
