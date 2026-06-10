import { useState } from 'react';

const cats = ['All', 'Food', 'Ambience', 'Chefs', 'Community', 'Events'];

// IMPROVED GALLERY - Using Pexels CDN for better reliability
const enhancedGallery = [
  { id: 1, title: 'Signature Idlies', category: 'Food', image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 2, title: 'Warm Cafe Ambience', category: 'Ambience', image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 3, title: 'Chef at Work', category: 'Chefs', image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 4, title: 'Masala Dosa', category: 'Food', image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 5, title: 'Community Gathering', category: 'Community', image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 6, title: 'Fresh Kerala Spices', category: 'Food', image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 7, title: 'Our Kitchen Team', category: 'Chefs', image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 8, title: 'Evening Glow', category: 'Ambience', image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 9, title: 'Special Event', category: 'Events', image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 10, title: 'Kerala Curry', category: 'Food', image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 11, title: 'Chai Time', category: 'Ambience', image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 12, title: 'Food Festival', category: 'Events', image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const filtered = active === 'All' ? enhancedGallery : enhancedGallery.filter(g => g.category === active);

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1400)' }} />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <span className="section-eyebrow">Visual Journey</span>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Gallery</h1>
          <div className="divider-gold" />
          <p style={{ color: '#888', fontSize: '0.9rem' }}>A glimpse into the world of Chaikaari</p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', padding: '1rem 0', overflowX: 'auto', scrollbarWidth: 'none' }}>
            {cats.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`menu-cat-btn ${active === cat ? 'active' : ''}`}
                style={{ flexShrink: 0 }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section style={{ padding: '2.5rem 0 4rem' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ gap: '0.5rem' }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map(img => (
              <div
                key={img.id}
                className="card-hover"
                style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4/3', cursor: 'pointer' }}
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img.image}
                  alt={img.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s' }}
                  loading="lazy"
                />
                <div
                  style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', transition: 'background 0.3s' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(0,0,0,0.6)';
                    e.currentTarget.querySelector('.overlay-text').style.opacity = '1';
                    e.currentTarget.previousSibling.style.transform = 'scale(1.08)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(0,0,0,0)';
                    e.currentTarget.querySelector('.overlay-text').style.opacity = '0';
                    e.currentTarget.previousSibling.style.transform = 'scale(1)';
                  }}
                >
                  <div className="overlay-text" style={{ opacity: 0, transition: 'opacity 0.3s', position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1rem', textAlign: 'center' }}>
                    <p style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>{img.title}</p>
                    <p style={{ color: '#d4a017', fontSize: '0.62rem', letterSpacing: '0.12em', marginTop: '0.3rem' }}>{img.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
          onClick={() => setLightbox(null)}
        >
          <div style={{ maxWidth: 900, width: '100%', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <img src={lightbox.image} alt={lightbox.title} style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block' }} />
            <div style={{ padding: '1rem', textAlign: 'center' }}>
              <p style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{lightbox.title}</p>
              <p style={{ color: '#d4a017', fontSize: '0.7rem', letterSpacing: '0.12em', marginTop: '0.25rem' }}>{lightbox.category}</p>
            </div>
            <button
              onClick={() => setLightbox(null)}
              style={{ position: 'absolute', top: '-1.5rem', right: 0, background: 'none', border: 'none', color: '#d4a017', fontSize: '1.5rem', cursor: 'pointer', padding: '0.25rem' }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}