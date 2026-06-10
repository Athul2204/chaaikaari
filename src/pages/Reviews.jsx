import { reviews } from '../components/mockData';

export default function Reviews() {
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1552566652-dbe3b36ba3c7?w=1400&q=80&fit=crop)' }} />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <span className="section-eyebrow">Voices of Trust</span>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Customer Reviews
          </h1>
          <div className="divider-gold" />
          <p style={{ color: '#888', fontSize: '0.9rem' }}>What our community says about us</p>
        </div>
      </section>

      {/* Summary bar */}
      <section style={{ background: '#111', borderBottom: '1px solid #1a1a1a', padding: '2rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '3rem', color: '#d4a017', fontWeight: 700, lineHeight: 1 }}>{avgRating}</div>
              <div style={{ color: '#d4a017', fontSize: '1.1rem', letterSpacing: '0.05em', margin: '0.25rem 0' }}>{'★'.repeat(5)}</div>
              <div style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Average Rating</div>
            </div>
            <div style={{ width: 1, height: 60, background: '#1a1a1a' }} className="hidden md:block" />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '3rem', color: '#d4a017', fontWeight: 700, lineHeight: 1 }}>{reviews.length}</div>
              <div style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '0.5rem' }}>Total Reviews</div>
            </div>
            <div style={{ width: 1, height: 60, background: '#1a1a1a' }} className="hidden md:block" />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '3rem', color: '#d4a017', fontWeight: 700, lineHeight: 1 }}>
                {Math.round((reviews.filter(r => r.rating === 5).length / reviews.length) * 100)}%
              </div>
              <div style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '0.5rem' }}>5-Star Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem' }}>
          <div style={{ gap: '1.25rem' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map(rev => (
              <div key={rev.id} className="card-hover" style={{ background: '#111', border: '1px solid #1a1a1a', padding: '1.75rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ color: '#d4a017', fontSize: '0.95rem', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                  {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                </div>
                <p style={{ color: '#777', fontSize: '0.87rem', lineHeight: 1.9, fontStyle: 'italic', flex: 1, marginBottom: '1.4rem' }}>
                  "{rev.comment}"
                </p>
                <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>{rev.name}</p>
                    <p style={{ color: '#555', fontSize: '0.7rem', letterSpacing: '0.06em', marginTop: '0.2rem' }}>{rev.date}</p>
                  </div>
                  <div style={{ width: 36, height: 36, background: '#d4a017', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontFamily: 'Georgia, serif', fontWeight: 700, color: '#000', flexShrink: 0 }}>
                    {rev.name[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a review CTA */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '3.5rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto" }} className="max-w-7xl mx-auto" style={{ padding: '0 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            Share Your Experience
          </h2>
          <div className="divider-gold" style={{ margin: '0 auto 1.25rem' }} />
          <p style={{ color: '#777', marginBottom: '2rem', fontSize: '0.88rem' }}>
            Visited us recently? We'd love to hear your thoughts.
          </p>
          <a
            href="https://wa.me/919847123456?text=Hi%20Chaikaari%2C%20I%20want%20to%20share%20my%20feedback"
            target="_blank" rel="noopener noreferrer"
            className="gold-btn"
          >
            Leave a Review
          </a>
        </div>
      </section>
    </div>
  );
}
