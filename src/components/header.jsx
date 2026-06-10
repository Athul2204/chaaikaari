import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsMenuOpen(false); }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/chefs', label: 'Chefs' },
    { to: '/menu', label: 'Menu' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header style={{
      background: scrolled ? 'rgba(8,8,8,0.97)' : '#0a0a0a',
      borderBottom: '1px solid #1a1a1a',
      backdropFilter: scrolled ? 'blur(8px)' : 'none',
      transition: 'background 0.3s, backdrop-filter 0.3s',
    }} className="sticky top-0 z-50">

      {/* Top bar — desktop only */}
      <div style={{ background: '#111', borderBottom: '1px solid #1e1e1e' }} className="hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <span style={{ fontSize: '0.68rem', color: '#888', letterSpacing: '0.1em' }}>
            TRIVANDRUM'S FINEST COMMUNITY CAFE
          </span>
          <div className="flex items-center gap-6">
            <a href="tel:+919847123456" style={{ fontSize: '0.68rem', color: '#888', letterSpacing: '0.08em', textDecoration: 'none' }}>
              📞 +91 9847 123 456
            </a>
            <span style={{ color: '#333' }}>|</span>
            <span style={{ fontSize: '0.68rem', color: '#888', letterSpacing: '0.08em' }}>⏰ 9 AM – 10 PM Daily</span>
            <a
              href="https://wa.me/919847123456"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '0.68rem', background: '#d4a017', color: '#000', letterSpacing: '0.1em', fontWeight: 700, padding: '0.3rem 0.9rem', textDecoration: 'none' }}
            >
              WHATSAPP ORDER
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-5">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.3rem, 4vw, 1.6rem)', fontWeight: 700, color: '#d4a017', letterSpacing: '0.08em', lineHeight: 1 }}>
              CHAIKAARI
            </div>
            <div style={{ fontSize: '0.55rem', color: '#555', letterSpacing: '0.22em', marginTop: '3px' }}>
              COMMUNITY CAFE · TRIVANDRUM
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile: phone + toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <a href="tel:+919847123456" style={{ color: '#d4a017', fontSize: '1.1rem', textDecoration: 'none' }}>📞</a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ color: '#d4a017', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', lineHeight: 1 }}
              aria-label="Toggle menu"
            >
              {isMenuOpen
                ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
              }
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        {isMenuOpen && (
          <nav style={{
            borderTop: '1px solid #1a1a1a',
            marginTop: '1rem',
            paddingTop: '1rem',
            paddingBottom: '0.75rem',
          }}>
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 0',
                  borderBottom: i < navLinks.length - 1 ? '1px solid #111' : 'none',
                  textDecoration: 'none',
                  color: location.pathname === link.to ? '#d4a017' : '#ccc',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  transition: 'color 0.2s',
                }}
              >
                {link.label}
                <span style={{ color: '#333', fontSize: '0.7rem' }}>›</span>
              </Link>
            ))}
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
              <a
                href="https://wa.me/919847123456"
                target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, textAlign: 'center', background: '#d4a017', color: '#000', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.1em', padding: '0.75rem', textDecoration: 'none', textTransform: 'uppercase' }}
              >
                WhatsApp Order
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
