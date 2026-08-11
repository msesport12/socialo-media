import React from 'react';

// Custom clean SVG Social Icons
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

export default function Footer({ onOpenCreators, onOpenRoiCalc, onOpenAdmin }) {
  const socialLinks = [
    { name: 'Instagram', icon: <InstagramIcon size={16} />, href: 'https://www.instagram.com/socialo.media' },
    { name: 'YouTube', icon: <YoutubeIcon size={16} />, href: 'https://www.youtube.com/@socialomedia' },
    { name: 'LinkedIn', icon: <LinkedinIcon size={16} />, href: 'https://www.linkedin.com/company/socialomedia' },
    { name: 'Twitter', icon: <TwitterIcon size={16} />, href: 'https://x.com/socialomedia' },
  ];

  return (
    <footer
      style={{
        background: '#060403',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        paddingTop: '60px',
        paddingBottom: '30px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr repeat(4, 1fr)',
            gap: '36px',
            marginBottom: '48px',
          }}
          className="footer-grid"
        >
          {/* Column 1: Brand Info with Pure Metallic SM Logo */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div className="logo-wrapper-pure" style={{ height: '38px', width: '48px' }}>
                <img
                  src="/images/sm-logo.png"
                  alt="SM Logo"
                  className="logo-img-pure"
                  style={{ height: '36px', width: 'auto' }}
                />
                <div className="logo-sweep-overlay" />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '800',
                  fontSize: '1.15rem',
                  color: '#FFFFFF',
                }}
              >
                Socialo <span style={{ color: '#F97316' }}>Media</span>
              </span>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.55', marginBottom: '20px', maxWidth: '280px' }}>
              Creator marketing platform helping brands grow through authentic influence and real connections.
            </p>

            {/* Social Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#FFFFFF';
                    e.currentTarget.style.borderColor = '#F97316';
                    e.currentTarget.style.background = 'rgba(249, 115, 22, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['About Us', 'Case Studies', 'Careers', 'Contact Us', 'Press Kit'].map((item) => (
                <li key={item}>
                  <a href="#hero" style={{ color: 'var(--text-muted)', fontSize: '0.82rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => (e.target.style.color = '#F97316')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Creator Discovery', 'Campaign Strategy', 'Campaign Management', 'UGC Campaigns', 'Performance Marketing'].map((item) => (
                <li key={item}>
                  <a href="#services" style={{ color: 'var(--text-muted)', fontSize: '0.82rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => (e.target.style.color = '#F97316')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: For Creators */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>For Creators</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Join Our Network', 'Creator Resources', 'Creator Login', 'Partner With Us'].map((item) => (
                <li key={item}>
                  <a href="#" onClick={(e) => { e.preventDefault(); onOpenCreators(); }} style={{ color: 'var(--text-muted)', fontSize: '0.82rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => (e.target.style.color = '#F97316')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Resources */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>Resources</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Blog', 'Guides', 'Reports', 'Tools', 'FAQ'].map((item) => (
                <li key={item}>
                  <a href="#" onClick={(e) => { e.preventDefault(); if (item === 'Tools') onOpenRoiCalc(); }} style={{ color: 'var(--text-muted)', fontSize: '0.82rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => (e.target.style.color = '#F97316')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            © 2026 Socialo Media. All rights reserved.
            {/* Hidden admin trigger dot */}
            <span
              onClick={onOpenAdmin}
              title="Admin Portal (Ctrl+Shift+A)"
              style={{
                display: 'inline-block',
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '20px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <a href="#" style={{ transition: 'color 0.2s ease' }} onMouseEnter={(e) => (e.target.style.color = '#F97316')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>
              Privacy Policy
            </a>
            <a href="#" style={{ transition: 'color 0.2s ease' }} onMouseEnter={(e) => (e.target.style.color = '#F97316')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
