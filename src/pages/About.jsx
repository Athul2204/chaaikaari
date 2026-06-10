import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1400)' }} />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <span className="section-eyebrow">Our Journey</span>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            About Chaikaari
          </h1>
          <div className="divider-gold" />
          <p style={{ color: '#888', fontSize: '0.9rem' }}>Celebrating homemade food and talented home chefs</p>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ gap: '2.5rem', alignItems: 'center' }}
            className="grid grid-cols-1 md:grid-cols-2">
            <div>
              <span className="section-eyebrow">Our Story</span>
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
                Born from Passion
              </h2>
              <div className="divider-gold" style={{ margin: '0.75rem 0 1.5rem' }} />
              <p style={{ color: '#777', fontSize: '0.88rem', lineHeight: 1.95, marginBottom: '1rem' }}>
                Chaikaari was born from a simple idea: to create a community-driven platform where talented home chefs can showcase their passion and culinary skills. What started as a small initiative in Trivandrum has grown into a movement supporting artisanal food makers.
              </p>
              <p style={{ color: '#777', fontSize: '0.88rem', lineHeight: 1.95, marginBottom: '1rem' }}>
                We recognized the untapped potential of skilled home chefs who wanted to turn their passion into a sustainable livelihood. Instead of these culinary talents remaining hidden in home kitchens, we created Chaikaari as a bridge between talented food creators and food lovers.
              </p>
              <p style={{ color: '#777', fontSize: '0.88rem', lineHeight: 1.95 }}>
                Today, Chaikaari stands as a testament to the power of community, authentic food, and supporting local talent.
              </p>
            </div>
            <div style={{ position: 'relative', paddingBottom: '2.5rem' }}>
              <img
                src="https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="Chef cooking"
                style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', bottom: '0', right: '0',
                background: '#d4a017', color: '#000',
                padding: '1.25rem 1.5rem',
                maxWidth: 220,
              }}>
                <div style={{ fontFamily: 'Georgia, serif', fontSize: '0.9rem', fontStyle: 'italic', lineHeight: 1.6, fontWeight: 700 }}>
                  "Every dish tells a story of passion, tradition, and local love."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              Mission & Vision
            </h2>
            <div className="divider-gold" />
          </div>
          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 md:grid-cols-2">
            {[
              {
                label: 'Our Mission',
                text: 'To empower talented home chefs by providing them with a dedicated platform to achieve financial independence while delivering authentic, homemade food experiences to our community.',
                points: ['Support and celebrate local culinary talent', 'Provide a sustainable platform for home-based businesses', 'Deliver authentic, high-quality homemade food', 'Build a community around food and culture'],
              },
              {
                label: 'Our Vision',
                text: 'To become the premier community cafe platform that celebrates and supports home chefs, transforming the way people experience authentic, local, homemade food.',
                points: ['A thriving community of talented home chefs with sustainable livelihoods', 'Recognition of home cooking as a valuable profession', 'Expansion to multiple locations celebrating local food cultures'],
              },
            ].map(sec => (
              <div key={sec.label} style={{ background: '#111', border: '1px solid #1a1a1a', padding: '2.5rem' }}>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.35rem', color: '#d4a017', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>{sec.label}</h3>
                <p style={{ color: '#777', fontSize: '0.86rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>{sec.text}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {sec.points.map(p => (
                    <li key={p} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ color: '#d4a017', fontWeight: 700, marginTop: '0.1rem', flexShrink: 0 }}>✓</span>
                      <span style={{ color: '#666', fontSize: '0.82rem', lineHeight: 1.6 }}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', padding: '3rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ gap: '1px', background: '#1a1a1a' }}
            className="grid grid-cols-2 md:grid-cols-4">
            {[
              { num: '6+', label: 'Talented Home Chefs' },
              { num: '50+', label: 'Homemade Dishes' },
              { num: '1000+', label: 'Happy Customers' },
              { num: '100%', label: 'Homemade Quality' },
            ].map(s => (
              <div key={s.label} style={{ background: '#111', textAlign: 'center', padding: '2.5rem 1rem' }}>
                <div style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#d4a017', fontWeight: 700, lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: '0.6rem', color: '#666', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '0.5rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              Why Choose Chaikaari?
            </h2>
            <div className="divider-gold" />
          </div>
          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 md:grid-cols-3">
            {[
              { icon: '👨‍🍳', title: 'Authentic & Fresh', desc: 'Every dish is freshly prepared by passionate home chefs using quality ingredients and traditional recipes passed down through generations.' },
              { icon: '🤝', title: 'Support Local', desc: 'When you eat at Chaikaari, you directly support talented home chefs and contribute to the local economy while enjoying authentic food.' },
              { icon: '❤️', title: 'Made with Love', desc: 'Every meal is prepared with care and passion. You can taste the difference that love and dedication make in every bite.' },
            ].map(f => (
              <div key={f.title} style={{ background: '#111', border: '1px solid #1a1a1a', padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: '#d4a017', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>{f.title}</h3>
                <p style={{ color: '#666', fontSize: '0.82rem', lineHeight: 1.85 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', padding: '3.5rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            Join the Chaikaari Community
          </h2>
          <div className="divider-gold" style={{ margin: '0 auto 1.75rem' }} />
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/menu" className="gold-btn">Explore Menu</Link>
            <Link to="/contact" className="outline-btn">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
}