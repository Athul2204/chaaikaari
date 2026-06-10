import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    subject: '', 
    message: '' 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus(null);

    try {
      // Initialize EmailJS (do this once per app, or on component mount)
      if (!emailjs.getConfig()) {
        emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      }

      // Send email via EmailJS
      const response = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: 'hello@chaikaari.com', // Recipient email
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone || 'Not provided',
          subject: formData.subject,
          message: formData.message,
          // Optional: Send copy to user
          reply_to: formData.email
        }
      );

      if (response.status === 200) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Thank you! Your enquiry has been submitted successfully. We will get back to you within 24 hours.' 
        });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (error) {
      console.error('Email send failed:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to send enquiry. Please try again or contact us via WhatsApp.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1400)' }} />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <span className="section-eyebrow">Reach Out</span>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Contact Us
          </h1>
          <div className="divider-gold" />
          <p style={{ color: '#888', fontSize: '0.9rem', maxWidth: 540, margin: '0 auto' }}>
            Table bookings, catering, home chef partnerships, or general enquiries — we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto", padding: '0 1.5rem' }}>
          <div style={{ gap: '2rem' }} className="grid grid-cols-1 lg:grid-cols-2">

            {/* Form */}
            <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                Send an Enquiry
              </h2>
              <div style={{ height: 2, width: 60, background: '#d4a017', marginBottom: '2rem' }} />

              {submitStatus && (
                <div style={{
                  background: submitStatus.type === 'success' ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
                  border: `1px solid ${submitStatus.type === 'success' ? '#166534' : '#7f1d1d'}`,
                  color: submitStatus.type === 'success' ? '#22c55e' : '#ef4444',
                  padding: '1rem 1.25rem', 
                  marginBottom: '1.5rem', 
                  fontSize: '0.85rem', 
                  lineHeight: 1.6,
                  borderRadius: '4px'
                }}>
                  {submitStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ gap: '1rem' }} className="grid grid-cols-1 sm:grid-cols-2">
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Full Name" 
                    required 
                    value={formData.name} 
                    onChange={handleChange}
                    style={{
                      background: '#0a0a0a',
                      border: '1px solid #222',
                      color: '#fff',
                      padding: '0.75rem',
                      fontSize: '0.9rem',
                      transition: 'border-color 0.2s'
                    }}
                  />
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Email Address" 
                    required 
                    value={formData.email} 
                    onChange={handleChange}
                    style={{
                      background: '#0a0a0a',
                      border: '1px solid #222',
                      color: '#fff',
                      padding: '0.75rem',
                      fontSize: '0.9rem',
                      transition: 'border-color 0.2s'
                    }}
                  />
                </div>
                <div style={{ gap: '1rem' }} className="grid grid-cols-1 sm:grid-cols-2">
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="Phone Number" 
                    value={formData.phone} 
                    onChange={handleChange}
                    style={{
                      background: '#0a0a0a',
                      border: '1px solid #222',
                      color: '#fff',
                      padding: '0.75rem',
                      fontSize: '0.9rem',
                      transition: 'border-color 0.2s'
                    }}
                  />
                  <select 
                    name="subject" 
                    required 
                    value={formData.subject} 
                    onChange={handleChange}
                    style={{
                      background: '#0a0a0a',
                      border: '1px solid #222',
                      color: formData.subject ? '#fff' : '#666',
                      padding: '0.75rem',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s'
                    }}
                  >
                    <option value="">Select Enquiry Type</option>
                    <option>General Enquiry</option>
                    <option>Table Reservation</option>
                    <option>Catering Service</option>
                    <option>Home Chef Partnership</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <textarea 
                  name="message" 
                  required 
                  value={formData.message} 
                  onChange={handleChange} 
                  placeholder="Tell us how we can help..." 
                  style={{ 
                    minHeight: 140,
                    background: '#0a0a0a',
                    border: '1px solid #222',
                    color: '#fff',
                    padding: '0.75rem',
                    fontSize: '0.9rem',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                    transition: 'border-color 0.2s'
                  }} 
                />
                <button 
                  type="submit" 
                  disabled={isLoading} 
                  className="gold-btn" 
                  style={{ 
                    width: '100%', 
                    cursor: isLoading ? 'not-allowed' : 'pointer', 
                    opacity: isLoading ? 0.7 : 1,
                    background: '#d4a017',
                    color: '#000',
                    border: 'none',
                    padding: '0.75rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    transition: 'all 0.2s'
                  }}
                >
                  {isLoading ? 'Sending…' : 'Send Enquiry'}
                </button>
              </form>
            </div>

            {/* Info panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Map-style location card */}
              <div style={{ position: 'relative', overflow: 'hidden', height: 180 }}>
                <img
                  src="https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Cafe"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.2rem', color: '#d4a017', fontWeight: 700, marginBottom: '0.3rem' }}>CHAIKAARI</div>
                    <div style={{ color: '#ccc', fontSize: '0.82rem' }}>📍 Trivandrum, Kerala</div>
                  </div>
                </div>
              </div>

              <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: '1.75rem' }}>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Contact Information</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { label: 'Address', value: 'Chaikaari Cafe, Trivandrum, Kerala', link: null },
                    { label: 'Phone', value: '+91 9847 123 456', link: 'tel:+919847123456' },
                    { label: 'Email', value: 'hello@chaikaari.com', link: 'mailto:hello@chaikaari.com' },
                    { label: 'Hours', value: 'Monday – Sunday, 9:00 AM – 10:00 PM', link: null },
                  ].map(item => (
                    <div key={item.label}>
                      <p style={{ color: '#d4a017', fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.2rem' }}>{item.label}</p>
                      {item.link
                        ? <a href={item.link} style={{ color: '#aaa', fontSize: '0.85rem', textDecoration: 'none' }}>{item.value}</a>
                        : <p style={{ color: '#777', fontSize: '0.85rem' }}>{item.value}</p>
                      }
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <div style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.2)', padding: '1.75rem' }}>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>WhatsApp Support</h3>
                <p style={{ color: '#777', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Need a quick response? Chat with us directly for fastest service.</p>
                <a href="https://wa.me/919847123456" target="_blank" rel="noreferrer"
                  style={{ display: 'inline-block', background: '#22c55e', color: '#000', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.75rem 1.5rem', textDecoration: 'none' }}>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Social */}
              <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: '1.75rem' }}>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Follow Us</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {['Instagram', 'Facebook', 'YouTube'].map(s => (
                    <a key={s} href="#"
                      style={{ fontSize: '0.68rem', color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', border: '1px solid #222', padding: '0.4rem 0.9rem', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.target.style.borderColor = '#d4a017'; e.target.style.color = '#d4a017'; }}
                      onMouseLeave={e => { e.target.style.borderColor = '#222'; e.target.style.color = '#555'; }}
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '4rem 0' }}>
        <div style={{ maxWidth: "80rem", width: "100%", margin: "0 auto", padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              Frequently Asked Questions
            </h2>
            <div className="divider-gold" />
          </div>
          <div style={{ gap: '1.25rem' }} className="grid grid-cols-1 md:grid-cols-2">
            {[
              { q: 'Do you accept table reservations?', a: 'Yes. Reservations can be requested through the contact form or directly via WhatsApp.' },
              { q: 'Do you provide catering services?', a: 'Yes, catering is available for events, corporate meetings, and private celebrations.' },
              { q: 'How can I become a Home Chef Partner?', a: 'Submit a partnership enquiry via the form above or WhatsApp and our team will contact you within 2 business days.' },
              { q: 'Do you offer takeaway orders?', a: 'Yes. Contact us via WhatsApp or phone for takeaway orders and we\'ll prepare it fresh for you.' },
            ].map(faq => (
              <div key={faq.q} style={{ background: '#111', border: '1px solid #1a1a1a', padding: '1.75rem' }}>
                <h3 style={{ color: '#d4a017', fontFamily: 'Georgia, serif', fontSize: '0.95rem', marginBottom: '0.75rem', lineHeight: 1.4 }}>{faq.q}</h3>
                <p style={{ color: '#666', fontSize: '0.85rem', lineHeight: 1.8 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}