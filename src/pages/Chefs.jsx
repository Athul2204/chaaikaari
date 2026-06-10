import { chefs } from '../components/mockData';

// Better, more diverse chef photos
const chefPhotos = {
  1: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500&q=80&fit=crop',
  2: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=500&q=80&fit=crop',
  3: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80&fit=crop',
  4: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80&fit=crop',
  5: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80&fit=crop',
  6: 'https://images.unsplash.com/photo-1565600515792-e4d2d16cb12a?w=500&q=80&fit=crop',
};

export default function Chefs() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1547592180-85f173990554?w=1400&q=80&fit=crop)' }} />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <span className="section-eyebrow">The Talent Behind Every Dish</span>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Home Chefs
          </h1>
          <div className="divider-gold" />
          <p style={{ color: '#888', fontSize: '0.9rem' }}>Meet the artisans behind our delicious homemade dishes</p>
        </div>
      </section>

      {/* Chefs Grid */}
      <section style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {chefs.map(chef => (
              <div key={chef.id} className="card-hover" style={{ background: '#111', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
                <div style={{ position: 'relative', height: 280 }}>
                  <img
                    src={chefPhotos[chef.id] || chef.image}
                    alt={chef.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.88) 30%, transparent 70%)' }} />
                  {chef.featured && (
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#d4a017', color: '#000', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', padding: '0.25rem 0.75rem', textTransform: 'uppercase' }}>
                      Featured
                    </div>
                  )}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
                    <p style={{ fontFamily: 'Georgia, serif', fontSize: '1.15rem', color: '#fff', fontWeight: 700, marginBottom: '0.2rem' }}>{chef.name}</p>
                    <p style={{ color: '#d4a017', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{chef.specialty}</p>
                  </div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <p style={{ color: '#666', fontSize: '0.82rem', lineHeight: 1.85, marginBottom: '1.25rem' }}>{chef.story}</p>
                  <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ color: '#d4a017', fontSize: '0.8rem', fontWeight: 700 }}>⭐ {chef.rating} Rating</span>
                      <span style={{ color: '#555', fontSize: '0.7rem', letterSpacing: '0.06em' }}>{chef.experience} exp.</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {chef.specialties.map(sp => (
                        <span key={sp} style={{ fontSize: '0.6rem', color: '#888', border: '1px solid #222', padding: '0.2rem 0.55rem', letterSpacing: '0.06em' }}>{sp}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join as chef CTA */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '3.5rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem', textAlign: 'center' }}>
          <span className="section-eyebrow">Join the Family</span>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            Are You a Home Chef?
          </h2>
          <div className="divider-gold" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: '#777', maxWidth: 500, margin: '0 auto 2rem', fontSize: '0.88rem', lineHeight: 1.85 }}>
            Join Chaikaari and turn your culinary passion into a sustainable livelihood. We provide the platform; you provide the magic.
          </p>
          <a
            href="https://wa.me/919847123456?text=Hello%20Chaikaari%2C%20I%20am%20interested%20in%20joining%20as%20a%20Home%20Chef"
            target="_blank" rel="noopener noreferrer"
            className="gold-btn"
          >
            Apply as Home Chef
          </a>
        </div>
      </section>
    </div>
  );
}
