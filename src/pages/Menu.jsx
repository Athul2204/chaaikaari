import { useState } from 'react';
import { menuItems } from '../components/mockData';

// Better, category-specific food images from Pexels (no rate limiting)
const categoryImages = {
  'Signature Idlies': 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=500',
  'Breakfast Specials': 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=500',
  'Homemade Snacks': 'https://images.pexels.com/photos/6210868/pexels-photo-6210868.jpeg?auto=compress&cs=tinysrgb&w=500',
  'Traditional Kerala Dishes': 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=500',
  'Tea & Beverages': 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=500',
  'Desserts': 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=500',
};

// Unique images per item - using Pexels CDN
const itemImages = {
  101: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=500',
  102: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=500',
  103: 'https://images.pexels.com/photos/6210868/pexels-photo-6210868.jpeg?auto=compress&cs=tinysrgb&w=500',
  201: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=500',
  202: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=500',
  203: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=500',
  301: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=500',
  302: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=500',
  303: 'https://images.pexels.com/photos/6210868/pexels-photo-6210868.jpeg?auto=compress&cs=tinysrgb&w=500',
  401: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=500',
  402: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=500',
  403: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=500',
  501: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=500',
  502: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=500',
  503: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=500',
  601: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=500',
  602: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=500',
  603: 'https://images.pexels.com/photos/6210868/pexels-photo-6210868.jpeg?auto=compress&cs=tinysrgb&w=500',
};

const categories = ['All', 'Signature Idlies', 'Breakfast Specials', 'Homemade Snacks', 'Traditional Kerala Dishes', 'Tea & Beverages', 'Desserts'];

export default function Menu() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? menuItems : menuItems.filter(i => i.category === active);

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1400)' }} />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <span className="section-eyebrow">Discover Our</span>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Full Menu
          </h1>
          <div className="divider-gold" />
          <p style={{ color: '#888', fontSize: '0.9rem', letterSpacing: '0.06em' }}>
            Authentic homemade dishes from our talented home chefs
          </p>
        </div>
      </section>

      {/* Category Filters — scrollable on mobile */}
      <section style={{ borderBottom: '1px solid #1a1a1a', background: '#0d0d0d', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', padding: '1rem 0', scrollbarWidth: 'none' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`menu-cat-btn ${active === cat ? 'active' : ''}`}
                style={{ flexShrink: 0 }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section style={{ padding: '3rem 0 4rem' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          {active !== 'All' && (
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', color: '#d4a017', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>{active}</h2>
              <div style={{ height: 1, width: 60, background: '#d4a017' }} />
            </div>
          )}

          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(item => (
              <div key={item.id} className="card-hover" style={{ background: '#111', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
                <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                  <img
                    src={itemImages[item.id] || categoryImages[item.category] || item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s' }}
                    loading="lazy"
                  />
                  <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'rgba(10,10,10,0.85)', border: '1px solid #1a1a1a', padding: '0.2rem 0.55rem' }}>
                    <span style={{ fontSize: '0.58rem', color: '#d4a017', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700 }}>
                      {item.category}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                    {item.name}
                  </h3>
                  <p style={{ fontSize: '0.68rem', color: '#d4a017', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    by {item.chef}
                  </p>
                  <p style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                    {item.description}
                  </p>
                  <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'Georgia, serif', fontSize: '1.35rem', color: '#d4a017', fontWeight: 700 }}>₹{item.price}</span>
                    <span style={{
                      fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                      padding: '0.25rem 0.7rem',
                      border: `1px solid ${item.availability ? '#166534' : '#7f1d1d'}`,
                      color: item.availability ? '#22c55e' : '#ef4444',
                    }}>
                      {item.availability ? 'Available' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order CTA */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '3.5rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            Want to Place an Order?
          </h2>
          <div className="divider-gold" style={{ margin: '0 auto 1.25rem' }} />
          <p style={{ color: '#777', marginBottom: '2rem', fontSize: '0.88rem' }}>
            Contact us via WhatsApp or phone to place your order
          </p>
          <a
            href="https://wa.me/919847123456?text=Hi%20Chaikaari%2C%20I%20would%20like%20to%20order"
            target="_blank" rel="noopener noreferrer"
            className="gold-btn"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}