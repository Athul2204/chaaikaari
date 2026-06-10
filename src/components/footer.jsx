import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid #1a1a1a' }}>
      <div className="max-w-7xl mx-auto" style={{ padding: '3.5rem 1.5rem 2rem' }}>
        <div style={{ gap: '2.5rem', marginBottom: '3rem' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#d4a017', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '0.4rem' }}>
              CHAIKAARI
            </div>
            <div style={{ fontSize: '0.58rem', color: '#444', letterSpacing: '0.22em', marginBottom: '1.25rem' }}>
              COMMUNITY CAFE · TRIVANDRUM
            </div>
            <p style={{ color: '#555', fontSize: '0.82rem', lineHeight: 1.75, marginBottom: '1rem' }}>
              Supporting talented home chefs, one authentic dish at a time. Trivandrum's premier community dining experience.
            </p>
            <p style={{ color: '#d4a017', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em' }}>
              SERVING THE WORLD'S BEST IDLIES!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.62rem', color: '#d4a017', letterSpacing: '0.18em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {[['/', 'Home'], ['/about', 'About Us'], ['/menu', 'Our Menu'], ['/chefs', 'Home Chefs'], ['/gallery', 'Gallery'], ['/reviews', 'Reviews'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to}
                    style={{ color: '#555', fontSize: '0.8rem', letterSpacing: '0.05em', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#d4a017'}
                    onMouseLeave={e => e.target.style.color = '#555'}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '0.62rem', color: '#d4a017', letterSpacing: '0.18em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Contact Us
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', color: '#555', fontSize: '0.8rem', lineHeight: 1.6 }}>
              <li>📍 Trivandrum, Kerala</li>
              <li>
                <a href="tel:+919847123456" style={{ color: '#555', textDecoration: 'none' }}>📞 +91 9847 123 456</a>
              </li>
              <li>
                <a href="mailto:hello@chaikaari.com" style={{ color: '#555', textDecoration: 'none' }}>✉️ hello@chaikaari.com</a>
              </li>
              <li>⏰ 9:00 AM – 10:00 PM Daily</li>
            </ul>
          </div>

          {/* Social + WhatsApp */}
          <div>
            <h4 style={{ fontSize: '0.62rem', color: '#d4a017', letterSpacing: '0.18em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Connect With Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.5rem' }}>
              {['Facebook', 'Instagram', 'YouTube'].map(s => (
                <a key={s} href="#"
                  style={{ color: '#555', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#d4a017'}
                  onMouseLeave={e => e.target.style.color = '#555'}
                >
                  {s}
                </a>
              ))}
            </div>
            <a
              href="https://wa.me/919847123456"
              target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-block', background: '#d4a017', color: '#000', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.65rem 1.25rem', textDecoration: 'none' }}
            >
              WhatsApp Order
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid #111', paddingTop: '1.5rem', gap: '0.75rem', alignItems: 'center', textAlign: 'center' }}
          className="flex flex-col md:flex-row md:justify-between md:text-left">
          <p style={{ color: '#333', fontSize: '0.72rem', letterSpacing: '0.06em' }}>
            © 2025 CHAIKAARI. ALL RIGHTS RESERVED.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service'].map(t => (
              <a key={t} href="#"
                style={{ color: '#333', fontSize: '0.72rem', letterSpacing: '0.06em', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#d4a017'}
                onMouseLeave={e => e.target.style.color = '#333'}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
