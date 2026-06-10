import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chefs, menuItems, reviews, offers } from '../components/mockData';

// IMPROVED HERO SLIDES - Using more reliable image sources
const heroSlides = [
  {
    headline: 'SAVOR THE FLAVORS',
    sub: 'Idlies that Ignite Your Palate',
    // Using Pexels CDN for better reliability
    bg: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    headline: "DISCOVER KERALA'S",
    sub: 'Rich Culinary Heritage on Your Plate',
    bg: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    headline: 'A SAVORY JOURNEY',
    sub: 'To the Heart of Authentic Home Cooking',
    bg: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
];

// IMPROVED MENU CATEGORIES - More reliable sources
const menuCategories = [
  { 
    name: 'Signature Idlies', 
    img: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400', 
    tagline: 'Soft & Fluffy' 
  },
  { 
    name: 'Breakfast Specials', 
    img: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=400', 
    tagline: 'Start Your Day' 
  },
  { 
    name: 'Homemade Snacks', 
    img: 'https://images.pexels.com/photos/6210868/pexels-photo-6210868.jpeg?auto=compress&cs=tinysrgb&w=400', 
    tagline: 'Crispy & Fresh' 
  },
  { 
    name: 'Traditional Kerala Dishes', 
    img: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=400', 
    tagline: 'Traditional Recipes' 
  },
  { 
    name: 'Tea & Beverages', 
    img: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400', 
    tagline: 'Warm & Comforting' 
  },
  { 
    name: 'Desserts', 
    img: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400', 
    tagline: 'Sweet & Scrumptious' 
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const topChefs = chefs.slice(0, 3);
  const signatureIdlies = menuItems.filter(i => i.category === 'Signature Idlies').slice(0, 3);
  const topReviews = reviews.slice(0, 3);
  const currentOffers = offers.slice(0, 2);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ background: '#0a0a0a' }}>

      {/* ── HERO SLIDER ── */}
      <section style={{ position: 'relative', height: '100vh', overflow: 'hidden', minHeight: 520 }}>
        {heroSlides.map((s, i) => (
          <div
            key={i}
            style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${s.bg})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              opacity: i === slide ? 1 : 0,
              transition: 'opacity 1.2s ease',
            }}
          />
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.25) 100%)' }} />

        {/* Watermark */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          fontFamily: 'Georgia, serif', fontSize: 'clamp(4rem, 14vw, 14rem)', color: 'rgba(212,160,23,0.035)',
          fontWeight: 700, letterSpacing: '0.06em', whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none',
        }}>CHAIKAARI</div>

        <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'center' }}>
          <div className="max-w-7xl mx-auto w-full" style={{ padding: '0 1.5rem' }}>
            <div style={{ maxWidth: 600 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ height: 1, width: 40, background: '#d4a017', flexShrink: 0 }} />
                <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                  Community Cafe · Trivandrum
                </span>
              </div>
              <h1 style={{
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(1.9rem, 6vw, 4rem)',
                fontWeight: 700, color: '#fff',
                letterSpacing: '0.06em', lineHeight: 1.1,
                marginBottom: '0.5rem', textTransform: 'uppercase',
              }}>
                {heroSlides[slide].headline}
              </h1>
              <h2 style={{
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(1rem, 2.5vw, 1.9rem)',
                color: '#d4a017', fontStyle: 'italic',
                marginBottom: '1.25rem', fontWeight: 400,
              }}>
                {heroSlides[slide].sub}
              </h2>
              <p style={{ color: '#aaa', fontSize: 'clamp(0.82rem, 1.5vw, 0.95rem)', lineHeight: 1.8, marginBottom: '2rem', maxWidth: 460 }}>
                Authentic homemade food from talented home chefs. Supporting local culinary artisans, one cup of chai at a time.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/menu" className="gold-btn">View Menu</Link>
                <Link to="/chefs" className="outline-btn">Meet Chefs</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem', zIndex: 3 }}>
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              style={{ width: i === slide ? 28 : 8, height: 3, background: i === slide ? '#d4a017' : '#444', border: 'none', cursor: 'pointer', transition: 'all 0.35s', padding: 0, borderRadius: 2 }}
            />
          ))}
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background: '#111', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '2.5rem 1.5rem' }}>
          <div style={{ gap: '1.5rem' }}
            className="grid grid-cols-2 md:grid-cols-4">
            {[
              { num: '6+', label: 'Home Chefs' },
              { num: '50+', label: 'Menu Items' },
              { num: '1000+', label: 'Happy Customers' },
              { num: '100%', label: 'Homemade Quality' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center', padding: '0.5rem 0' }}>
                <div style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#d4a017', fontWeight: 700, lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: '0.62rem', color: '#666', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '0.4rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT IS CHAIKAARI ── */}
      <section style={{ background: '#0a0a0a', padding: '4rem 0 4.5rem' }}>
        <div className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-eyebrow">Our Story</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 3vw, 2.6rem)', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              What is Chaikaari?
            </h2>
            <div className="divider-gold" />
          </div>

          <div style={{ gap: '2.5rem' }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: '👨‍🍳', title: 'Home Chefs', desc: 'Talented culinary artisans sharing their passion from home kitchens across Trivandrum.' },
              { icon: '🏡', title: 'Community-Driven', desc: 'Supporting local food entrepreneurs and building a vibrant food community.' },
              { icon: '❤️', title: 'Authentic & Fresh', desc: 'Real homemade food, prepared with care and served with love.' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.15rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.6rem' }}>
                  {item.title}
                </h3>
                <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIGNATURE MENU PREVIEW ── */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a', padding: '4rem 0' }}>
        <div className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-eyebrow">Culinary Delights</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 3vw, 2.6rem)', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Menu Categories
            </h2>
            <div className="divider-gold" />
          </div>

          <div style={{ gap: '1.5rem' }} className="grid grid-cols-2 md:grid-cols-3">
            {menuCategories.map((cat, i) => (
              <div key={i} className="card-hover" style={{ position: 'relative', overflow: 'hidden', aspectRatio: '1/1', cursor: 'pointer' }}>
                <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0) 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 1rem' }}>
                  <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '0.98rem', color: '#fff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.3rem' }}>
                    {cat.name}
                  </h3>
                  <p style={{ color: '#d4a017', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {cat.tagline}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/menu" className="gold-btn">Explore Full Menu</Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED HOME CHEFS ── */}
      <section style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', padding: '4rem 0 4.5rem' }}>
        <div className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-eyebrow">The Talent Behind</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 3vw, 2.6rem)', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Featured Home Chefs
            </h2>
            <div className="divider-gold" />
          </div>

          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 md:grid-cols-3">
            {chefs.slice(0, 3).map(chef => (
              <div key={chef.id} className="card-hover" style={{ background: '#111', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
                <div style={{ position: 'relative', height: 240 }}>
                  <img src={chef.image} alt={chef.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.88) 35%, transparent 70%)' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem 1rem 0.85rem' }}>
                    <p style={{ fontFamily: 'Georgia, serif', fontSize: '1.1rem', color: '#fff', fontWeight: 700 }}>{chef.name}</p>
                    <p style={{ color: '#d4a017', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{chef.specialty}</p>
                  </div>
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <p style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.75, marginBottom: '1rem' }}>{chef.story.slice(0, 120)}…</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#d4a017', fontSize: '0.8rem', fontWeight: 700 }}>⭐ {chef.rating}</span>
                    <Link to="/chefs" style={{ fontSize: '0.68rem', color: '#d4a017', letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase', fontWeight: 700 }}>
                      View Profile →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/chefs" className="gold-btn">Meet All Chefs</Link>
          </div>
        </div>
      </section>

      {/* ── CURRENT OFFERS ── */}
      <section style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-eyebrow">Exclusive Deals</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 3vw, 2.6rem)', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Current Offers
            </h2>
            <div className="divider-gold" />
          </div>

          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 md:grid-cols-2">
            {offers.slice(0, 2).map(offer => (
              <div key={offer.id} className="card-hover" style={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                <img src={offer.image} alt={offer.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.9) 50%, rgba(0,0,0,0.25) 100%)' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '1.75rem' }}>
                  <div>
                    <span style={{ background: '#d4a017', color: '#000', fontSize: '1.1rem', fontWeight: 900, padding: '0.2rem 0.65rem', display: 'inline-block', marginBottom: '0.65rem' }}>
                      {offer.discount}
                    </span>
                    <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(0.9rem, 2.5vw, 1.15rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>{offer.title}</h3>
                    <p style={{ color: '#aaa', fontSize: '0.78rem', lineHeight: 1.6, marginBottom: '0.4rem' }}>{offer.description}</p>
                    <p style={{ color: '#666', fontSize: '0.68rem', letterSpacing: '0.08em' }}>{offer.validity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-eyebrow">Voices of Trust</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 3vw, 2.6rem)', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              What Our Customers Say
            </h2>
            <div className="divider-gold" />
          </div>

          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 md:grid-cols-3">
            {reviews.slice(0, 3).map(rev => (
              <div key={rev.id} style={{ background: '#111', border: '1px solid #1a1a1a', padding: '1.75rem' }}>
                <div style={{ color: '#d4a017', fontSize: '1rem', marginBottom: '0.9rem', letterSpacing: '0.05em' }}>
                  {'★'.repeat(rev.rating)}
                </div>
                <p style={{ color: '#888', fontSize: '0.87rem', lineHeight: 1.85, fontStyle: 'italic', marginBottom: '1.4rem' }}>
                  "{rev.comment}"
                </p>
                <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '1rem' }}>
                  <p style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>{rev.name}</p>
                  <p style={{ color: '#555', fontSize: '0.7rem', letterSpacing: '0.06em', marginTop: '0.2rem' }}>{rev.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/reviews" className="outline-btn">Read All Reviews</Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid #1a1a1a', padding: '5rem 0' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.18)',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }} />
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ position: 'relative', zIndex: 1, padding: '0 1.5rem', textAlign: 'center' }}>
          <span className="section-eyebrow">Great Taste in Every Sense</span>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Ready to Experience Authentic<br />Homemade Food?
          </h2>
          <div className="divider-gold" style={{ margin: '1rem auto 1.5rem' }} />
          <p style={{ color: '#aaa', maxWidth: 480, margin: '0 auto 2.5rem', fontSize: '0.88rem', lineHeight: 1.85 }}>
            Visit Chaikaari today or reach out for more information about our menu, catering, and home chef partnerships.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="gold-btn">Contact Us</Link>
            <a
              href="https://wa.me/919847123456?text=Hello%20Chaikaari%2C%20I'd%20like%20to%20know%20more"
              target="_blank" rel="noopener noreferrer"
              className="outline-btn"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}