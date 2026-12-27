-- Kaafiye Electronics — Seed Data
-- Run after schema.sql in Supabase SQL Editor

insert into public.categories (slug, name_en, name_so, icon_type)
values
  ('mobiles', 'Mobiles', 'Mobiles', 'phone'),
  ('laptops', 'Laptops', 'Laptops', 'laptop'),
  ('home-tv', 'TV & Home', 'TV & Guri', 'tv'),
  ('solar', 'Solar', 'Solar', 'solar'),
  ('other', 'Accessories', 'Agab kale', 'head')
on conflict (slug) do nothing;

insert into public.products (category_slug, icon_type, name, specs, price, old_price, accent_color)
values
  ('mobiles', 'phone', 'Smartphone Pro 5G', '256GB · 8GB RAM · Camera 108MP', 420.00, 480.00, '#e10600'),
  ('mobiles', 'phone', 'Smartphone Lite', '128GB · 6GB RAM · 5000mAh battery', 145.00, 0.00, '#2563eb'),
  ('mobiles', 'phone', 'Smartphone Max', '512GB · 12GB RAM · Screen 6.8"', 690.00, 760.00, '#7c3aed'),
  ('laptops', 'laptop', 'Laptop Business 14"', 'Core i5 · 16GB · 512GB SSD', 480.00, 540.00, '#e10600'),
  ('laptops', 'laptop', 'Laptop Gaming 16"', 'Core i7 · 32GB · 1TB SSD', 1150.00, 0.00, '#7c3aed'),
  ('laptops', 'laptop', 'Laptop Student 15"', 'Core i3 · 8GB · 256GB SSD', 290.00, 330.00, '#0d9488'),
  ('home-tv', 'tv', 'Smart TV 55" 4K', '4K UHD · WiFi · HDMI x3', 390.00, 450.00, '#f97316'),
  ('home-tv', 'fridge', 'Double-Door Fridge', '300L · Energy saver', 340.00, 0.00, '#e10600'),
  ('solar', 'solar', 'Home Solar Kit', 'Panel + Battery + Inverter', 560.00, 640.00, '#e10600'),
  ('solar', 'solar', 'Solar Panel 200W', 'Mono · Waterproof', 95.00, 0.00, '#e10600'),
  ('other', 'head', 'Headphones Wireless', '40 hours · Noise cancel', 45.00, 60.00, '#e10600'),
  ('other', 'watch', 'Smart Watch', 'Health and calls', 38.00, 0.00, '#2563eb'),
  ('other', 'game', 'Gaming Controller', 'Wireless · Vibration', 29.00, 35.00, '#e10600');
