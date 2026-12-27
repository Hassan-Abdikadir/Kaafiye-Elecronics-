import { Router } from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = Router();

const SAMPLE_PRODUCTS = [
  { id: 1, category_slug: 'mobiles', icon_type: 'phone', name: 'Smartphone Pro 5G', specs: '256GB · 8GB RAM · 108MP Pro Camera · 120Hz AMOLED', price: 420, old_price: 480, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80' },
  { id: 2, category_slug: 'mobiles', icon_type: 'phone', name: 'Smartphone Lite 4G', specs: '128GB · 6GB RAM · 5000mAh Fast Charge', price: 145, old_price: 175, accent_color: '#2563eb', image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80' },
  { id: 3, category_slug: 'mobiles', icon_type: 'phone', name: 'Smartphone Max Ultra', specs: '512GB · 12GB RAM · 6.8" Titanium Display', price: 690, old_price: 760, accent_color: '#7c3aed', image_url: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=800&q=80' },
  { id: 4, category_slug: 'laptops', icon_type: 'laptop', name: 'Laptop Business 14"', specs: 'Intel Core i5 · 16GB RAM · 512GB NVMe SSD', price: 480, old_price: 540, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80' },
  { id: 5, category_slug: 'laptops', icon_type: 'laptop', name: 'Laptop Gaming 16" RTX', specs: 'Core i7 · 32GB RAM · 1TB SSD · 165Hz', price: 1150, old_price: 1290, accent_color: '#7c3aed', image_url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80' },
  { id: 6, category_slug: 'laptops', icon_type: 'laptop', name: 'Laptop Student 15"', specs: 'Core i3 · 8GB RAM · 256GB SSD · Slim', price: 290, old_price: 330, accent_color: '#0d9488', image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80' },
  { id: 7, category_slug: 'home-tv', icon_type: 'tv', name: 'Smart TV 55" 4K UHD', specs: '4K HDR10+ · WiFi · YouTube & Netflix · HDMI x3', price: 390, old_price: 450, accent_color: '#f97316', image_url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80' },
  { id: 8, category_slug: 'home-tv', icon_type: 'fridge', name: 'Double-Door Inverter Fridge', specs: '300L · Low Power · Fast Freeze · Solar Ready', price: 340, old_price: 390, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80' },
  { id: 9, category_slug: 'solar', icon_type: 'solar', name: 'Home Solar Kit 3kW', specs: 'Panels + Lithium Battery + Hybrid Inverter', price: 560, old_price: 640, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80' },
  { id: 10, category_slug: 'solar', icon_type: 'solar', name: 'Monocrystalline Solar Panel 200W', specs: 'High Efficiency · IP68 Waterproof · 25-Yr Output', price: 95, old_price: 115, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80' },
  { id: 11, category_slug: 'other', icon_type: 'head', name: 'ANC Wireless Headphones', specs: '40h Battery · Active Noise Cancelling · USB-C', price: 45, old_price: 60, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { id: 12, category_slug: 'other', icon_type: 'watch', name: 'AMOLED Smart Watch Pro', specs: 'Bluetooth Calls · Heart Rate · Waterproof', price: 38, old_price: 49, accent_color: '#2563eb', image_url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80' },
  { id: 13, category_slug: 'other', icon_type: 'game', name: 'Pro Wireless Gaming Controller', specs: 'Dual Vibration · Hall Effect Joysticks · PC & Console', price: 29, old_price: 38, accent_color: '#e10600', image_url: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=800&q=80' }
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
