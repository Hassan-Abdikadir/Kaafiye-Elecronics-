import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import PageHero3D from '../components/PageHero3D.jsx';

export default function Shop({
  lang,
  products,
  initialCategory = 'all',
  initialOnlyWished = false,
  onAdd,
  onQuickView,
  wishlist,
  onToggleWish,
  compareIds = [],
  onToggleCompare
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(1300);
  const [onlyWished, setOnlyWished] = useState(initialOnlyWished);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setOnlyWished(initialOnlyWished);
  }, [initialOnlyWished]);

  // Interactive Solar Calculator state
  const [bulbs, setBulbs] = useState(6);
  const [fans, setFans] = useState(2);
  const [hasFridge, setHasFridge] = useState(true);

  const L = (en, so) => (lang === 'en' ? en : so);
  const activeCategory = initialCategory !== 'all' ? initialCategory : category;

  const estimatedWatts = bulbs * 12 + fans * 45 + (hasFridge ? 180 : 0);
  const recommendedSolarId = estimatedWatts > 200 ? 9 : 10;
  const recommendedProduct = products.find((p) => p.id === recommendedSolarId);
  const recommendedSolar = estimatedWatts > 200 ? 'Home Solar Kit 3kW ($560)' : 'Solar Panel 200W ($95)';

  let filtered = products.filter((p) => {
    const matchesCat = activeCategory === 'all' || p.category_slug === activeCategory;
    const matchesQ =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.specs.toLowerCase().includes(query.toLowerCase()) ||
      (p.brand || '').toLowerCase().includes(query.toLowerCase());
    const matchesPrice = Number(p.price) <= maxPrice;
    const matchesWish = !onlyWished || wishlist.includes(p.id);
    return matchesCat && matchesQ && matchesPrice && matchesWish;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'discount') {
    filtered = [...filtered].sort(
      (a, b) => (b.old_price - b.price) - (a.old_price - a.price)
    );
  }

  const heroConfigs = {
    all: {
      kicker: L('Full Electronics Catalog', 'Dukaanka Guud ee Kaafiye'),
      title: L('All', 'Dhammaan'),
      highlight: L('Electronics', 'Electronics-ka'),
      phrases: [
        L('Flagship 5G Smartphones.', 'Telefoono 5G Casri ah.'),
        L('High-Speed Laptops & Gaming.', 'Laptops Xawaare Sare leh.'),
        L('4K Smart TVs & Solar Kits.', 'TV-yo 4K & Tamarta Solar.')
      ],
      desc: L(
        'Explore our complete collection of authentic devices with 3D Quick View, side-by-side compare, and official warranty.',
        'Baadh dhammaan qalabka asal-ka ah ee leh damaanad rasmi ah, isbarbardhig, iyo keenis degdeg ah.'
      ),
      badges: [L('⚡ 13+ Top Devices', '⚡ 13+ Alaabood'), L('⚖️ Compare Models', '⚖️ Isbarbardhig'), L('🚚 Same-Day Delivery', '🚚 Keenis Degdeg ah')],
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
      floatingTop: '🔥 Up to 25% OFF',
      floatingBottom: '🎁 Code: KAAFIYE10',
      cardTitle: 'Kaafiye Flagship Series',
      cardSubtitle: L('Best Sellers 2026', 'Kuwa Ugu Iibka Badan'),
      accentTag: L('In Stock Now', 'Diyaar Hadda')
    },
    mobiles: {
      kicker: L('5G Mobile Division', 'Qaybta Telefoonada 5G'),
      title: L('Smartphones &', 'Telefoonada'),
      highlight: L('5G Flagships', 'Casriga ah'),
      phrases: [
        L('108MP Pro Camera Systems.', 'Kamarad 108MP Pro ah.'),
        L('120Hz AMOLED Displays.', 'Shaashad 120Hz AMOLED.'),
        L('5000mAh All-Day Battery.', 'Beteri 5000mAh oo Waara.')
      ],
      desc: L(
        'Factory-unlocked 5G & 4G smartphones built for speed, photography, and long battery life.',
        'Telefoono 5G iyo 4G ah oo furan, leh kamarado heer sare ah iyo beteri waara.'
      ),
      badges: [L('📱 Factory Unlocked', '📱 Furitaan Caalami ah'), L('🛡️ 2-Yr Warranty', '🛡️ Damaanad 2 Sano'), L('⚡ Fast Charging', '⚡ Dab Degdeg ah')],
      image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=800&q=80',
      floatingTop: '📸 108MP Pro Cam',
      floatingBottom: '⚡ 5G Ultra Speed',
      cardTitle: 'Smartphone Max Ultra',
      cardSubtitle: '512GB · 12GB RAM',
      accentTag: 'From $145'
    },
    laptops: {
      kicker: L('Pro Computing & Gaming', 'Qaybta Laptops-ka'),
      title: L('Laptops &', 'Laptops &'),
      highlight: L('Workstations', 'Shaqo Xooggan'),
      phrases: [
        L('Intel Core i5 & i7 Power.', 'Awoodda Core i5 & i7.'),
        L('NVMe SSD Ultra-Fast Boot.', 'NVMe SSD Xawaare Sare.'),
        L('165Hz RTX Gaming Displays.', 'Shaashad 165Hz Gaming.')
      ],
      desc: L(
        'Engineered for students, business executives, developers, and competitive gamers.',
        'Loogu talagalay ardayda, ganacsatada, barnaamij-sameeyayaasha, iyo ciyaartoyda.'
      ),
      badges: [L('💻 Business & Gaming', '💻 Shaqo & Gaming'), L('⚡ NVMe SSD', '⚡ NVMe SSD'), L('🛡️ 2-Yr Hardware Care', '🛡️ Damaanad 2 Sano')],
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
      floatingTop: '🚀 Up to 32GB RAM',
      floatingBottom: '🎮 165Hz RTX Ready',
      cardTitle: 'Laptop Gaming 16" RTX',
      cardSubtitle: 'Core i7 · 1TB SSD',
      accentTag: 'From $290'
    },
    'home-tv': {
      kicker: L('Smart Home & Entertainment', 'Qalabka Guriga & TV-yada'),
      title: L('4K Smart TVs &', 'TV-yo 4K &'),
      highlight: L('Home Living', 'Qalabka Guriga'),
      phrases: [
        L('Cinema-Grade 4K HDR10+.', 'Tayada Shaneemada 4K HDR10+.'),
        L('Low-Power Inverter Fridges.', 'Talaagado Koronto Yareeya.'),
        L('Built-In WiFi & Streaming.', 'WiFi & YouTube/Netflix.')
      ],
      desc: L(
        'Upgrade your living room and kitchen with energy-saving 4K TVs and solar-ready inverter fridges.',
        'Qurxi gurigaaga TV-yo 4K ah iyo talaagado inverter ah oo koronto yar isticmaala.'
      ),
      badges: [L('📺 4K UHD HDR10+', '📺 4K UHD HDR10+'), L('❄️ Solar-Ready Fridges', '❄️ Talaagad Solar-Ready'), L('🛡️ 3-Yr Compressor', '🛡️ Damaanad 3 Sano')],
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
      floatingTop: '🎬 55" 4K Cinema',
      floatingBottom: '❄️ A++ Energy Saver',
      cardTitle: 'Smart TV 55" 4K UHD',
      cardSubtitle: 'WiFi · HDR10+ · HDMI x3',
      accentTag: 'From $340'
    },
    solar: {
      kicker: L('Clean 24/7 Energy', 'Tamarta Nadiifta ah ee 24/7'),
      title: L('Solar Energy', 'Tamarta'),
      highlight: L('Systems', 'Cadceedda (Solar)'),
      phrases: [
        L('Complete 3kW Home Solar Kits.', 'Nidaamka Guriga ee 3kW Solar.'),
        L('IP68 Waterproof Mono Panels.', 'Solar Panels Biyo-celin ah.'),
        L('Long-Life Lithium Storage.', 'Beteri Lithium oo Waara.')
      ],
      desc: L(
        'Say goodbye to blackouts and high electricity bills with Kaafiye high-efficiency solar kits.',
        'Ka bax koronto la’aanta iyo biilasha qaaliga ah adigoo isticmaalaya qalabka Solar-ka ee Kaafiye.'
      ),
      badges: [L('☀️ 25-Yr Panel Output', '☀️ 25 Sano Wax-soo-saar'), L('🔋 Lithium Ready', '🔋 Beteri Lithium'), L('🛡️ 5-Yr Kit Warranty', '🛡️ Damaanad 5 Sano')],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
      floatingTop: '☀️ 200W–3kW Kits',
      floatingBottom: '🔋 Zero Blackouts',
      cardTitle: 'Home Solar Kit 3kW',
      cardSubtitle: 'Panel + Battery + Inverter',
      accentTag: 'From $95'
    }
  };

  const hero = heroConfigs[activeCategory] || heroConfigs.all;

  return (
    <div className="page-enter">
      <PageHero3D
        kicker={hero.kicker}
        title={hero.title}
        highlight={hero.highlight}
        typewriterPhrases={hero.phrases}
        description={hero.desc}
        badges={hero.badges}
        image={hero.image}
        floatingTop={hero.floatingTop}
        floatingBottom={hero.floatingBottom}
        cardTitle={hero.cardTitle}
        cardSubtitle={hero.cardSubtitle}
        accentTag={hero.accentTag}
      />

      <section className="w sec">
        {/* Interactive Solar Size Calculator on Solar Page */}
        {activeCategory === 'solar' && (
          <div className="solar-calc">
            <div className="solar-grid">
              <div>
                <h2 style={{ marginBottom: 8 }}>
                  ☀️ {L('Interactive Solar Size Calculator', 'Xisaabiyaha Tamarta Solar-ka')}
                </h2>
                <p style={{ color: 'var(--mut)', marginBottom: 18 }}>
                  {L(
                    'Select your home appliances to calculate daily load and get an instant Kaafiye Solar recommendation.',
                    'Dooro qalabka gurigaaga si aan kuugu xisaabino awoodda Solar-ka ku habboon.'
                  )}
                </p>

                <div style={{ display: 'grid', gap: 14 }}>
                  <div className="range-wrap">
                    <strong style={{ minWidth: 130 }}>{L('LED Bulbs', 'Nalalka LED')}: {bulbs}</strong>
                    <input type="range" min="1" max="20" value={bulbs} onChange={(e) => setBulbs(Number(e.target.value))} />
                  </div>
                  <div className="range-wrap">
                    <strong style={{ minWidth: 130 }}>{L('Fans / TV', 'Marwaxad / TV')}: {fans}</strong>
                    <input type="range" min="0" max="6" value={fans} onChange={(e) => setFans(Number(e.target.value))} />
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={hasFridge}
                      onChange={(e) => setHasFridge(e.target.checked)}
                      style={{ width: 20, height: 20 }}
                    />
                    {L('Include Inverter Fridge (180W)', 'Ku dar Talaagad Inverter ah (180W)')}
                  </label>
                </div>
              </div>

              <div className="solar-result-box">
                <small style={{ opacity: 0.85, fontWeight: 800, textTransform: 'uppercase' }}>
                  {L('Estimated Load', 'Awoodda Loo Baahan Yahay')}
                </small>
                <div style={{ fontSize: 42, fontWeight: 900, margin: '6px 0' }}>{estimatedWatts}W</div>
                <div style={{ fontSize: 14, opacity: 0.92, marginBottom: 12 }}>
                  {L('Recommended System:', 'Nidaamka Ku Habboon:')}
                </div>
                <strong style={{ fontSize: 18, display: 'block', marginBottom: 14 }}>{recommendedSolar}</strong>
                {recommendedProduct && (
                  <button
                    className="btn dark"
                    style={{ width: '100%' }}
                    onClick={() => onAdd(recommendedProduct)}
                  >
                    {L('+ Add Recommended Kit', '+ Ku dar Dambiisha')}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3D Category Feature Highlights */}
        <div className="cat-grid" style={{ marginBottom: 26 }}>
          <div className="pillar-3d" style={{ padding: 18 }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>🛡️</div>
            <strong>{L('Official Warranty', 'Damaanad Rasmi ah')}</strong>
            <p style={{ fontSize: 12.5, color: 'var(--mut)' }}>{L('1 to 5 years coverage', '1 ilaa 5 sano oo damaanad ah')}</p>
          </div>
          <div className="pillar-3d" style={{ padding: 18 }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>⚖️</div>
            <strong>{L('Side-by-Side Compare', 'Isbarbardhig Alaabta')}</strong>
            <p style={{ fontSize: 12.5, color: 'var(--mut)' }}>{L('Click ⚖️ on any card', 'Guji ⚖️ kaar kasta')}</p>
          </div>
          <div className="pillar-3d" style={{ padding: 18 }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>🚚</div>
            <strong>{L('Free Delivery > $200', 'Keenis Bilaash > $200')}</strong>
            <p style={{ fontSize: 12.5, color: 'var(--mut)' }}>{L('Same-day city courier', 'Keenis isla maalintaas')}</p>
          </div>
          <div className="pillar-3d" style={{ padding: 18 }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>🎁</div>
            <strong>{L('10% Off: KAAFIYE10', '10% Dhimis: KAAFIYE10')}</strong>
            <p style={{ fontSize: 12.5, color: 'var(--mut)' }}>{L('Apply at checkout', 'Ku qor marka aad dalbanayso')}</p>
          </div>
        </div>

        {/* Glassmorphic Filter Dock */}
        <div className="glass-dock">
          <div className="filter-bar" style={{ marginBottom: initialCategory === 'all' ? 16 : 0 }}>
            <input
              type="search"
              placeholder={L('Search phones, laptops, solar...', 'Raadi telefoono, laptops, solar...')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ flex: 1, minWidth: 220 }}
            />
            <div className="range-wrap">
              <span style={{ fontSize: 13, fontWeight: 800, whiteSpace: 'nowrap' }}>
                {L('Max', 'Ugu badnaan')}: ${maxPrice}
              </span>
              <input
                type="range"
                min="50"
                max="1300"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ width: 200 }}>
              <option value="featured">{L('Sort: Featured', 'Kala sooc: Caadi')}</option>
              <option value="price-asc">{L('Price: Low to High', 'Qiimo: Kan ugu jaban')}</option>
              <option value="price-desc">{L('Price: High to Low', 'Qiimo: Kan ugu qaalisan')}</option>
              <option value="discount">{L('Biggest Savings', 'Dhimista ugu badan')}</option>
            </select>
            <button
              className={`chip ${onlyWished ? 'on' : ''}`}
              onClick={() => setOnlyWished((w) => !w)}
            >
              ❤️ {L('Wishlist', 'La jeclaaday')} ({wishlist.length})
            </button>
          </div>

          {initialCategory === 'all' && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                ['all', L('All', 'Dhammaan')],
                ['mobiles', 'Mobiles'],
                ['laptops', 'Laptops'],
                ['home-tv', L('TV & Home', 'TV & Guri')],
                ['solar', 'Solar'],
                ['other', L('Accessories', 'Agab kale')]
              ].map(([slug, label]) => (
                <button
                  key={slug}
                  className={`chip ${category === slug ? 'on' : ''}`}
                  onClick={() => setCategory(slug)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-box" style={{ textAlign: 'center', padding: 50 }}>
            <h3 style={{ marginBottom: 14 }}>{L('No matching products found.', 'Alaab u dhiganta lama helin.')}</h3>
            <button
              className="btn"
              onClick={() => {
                setQuery('');
                setCategory(initialCategory);
                setMaxPrice(1300);
                setOnlyWished(false);
              }}
            >
              {L('Reset Filters', 'Dib u deji Shaandhaynta')}
            </button>
          </div>
        ) : (
          <div className="prod-grid">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={onAdd}
                onQuickView={onQuickView}
                isWished={wishlist.includes(p.id)}
                onToggleWish={onToggleWish}
                isCompared={compareIds.includes(p.id)}
                onToggleCompare={onToggleCompare}
                lang={lang}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
