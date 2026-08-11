import React from 'react';

export default function BrandTicker() {
  const brands = [
    { name: 'logitech', font: "'Inter', sans-serif", weight: '700' },
    { name: 'AMD', font: "'Plus Jakarta Sans', sans-serif", weight: '800', style: 'italic' },
    { name: 'RedBull', font: "'Inter', sans-serif", weight: '900' },
    { name: 'Discord', font: "'Plus Jakarta Sans', sans-serif", weight: '800' },
    { name: 'Deloitte.', font: "'Inter', sans-serif", weight: '700' },
    { name: 'Lenovo', font: "'Plus Jakarta Sans', sans-serif", weight: '700' },
    { name: 'intel.', font: "'Inter', sans-serif", weight: '700', style: 'italic' },
    { name: 'NVIDIA.', font: "'Plus Jakarta Sans', sans-serif", weight: '900' },
  ];

  return (
    <section id="brands" style={{ padding: '24px 0 40px 0', position: 'relative' }}>
      <div className="container">
        {/* Orange Glass Bar Container */}
        <div
          className="glass-card"
          style={{
            padding: '20px 28px',
            borderRadius: '18px',
            background: 'rgba(22, 16, 12, 0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(249, 115, 22, 0.25)',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(249, 115, 22, 0.12)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: '800',
                letterSpacing: '0.15em',
                color: '#FB923C',
                textTransform: 'uppercase',
                textShadow: '0 0 10px rgba(249, 115, 22, 0.3)',
              }}
            >
              ✦ TRUSTED BY AMBITIOUS BRANDS ✦
            </span>
          </div>

          {/* Marquee Wrapper */}
          <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
            {/* Left/Right Fading Gradients inside orange glass bar */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: '70px',
                background: 'linear-gradient(90deg, rgba(22, 16, 12, 0.95) 0%, transparent 100%)',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                width: '70px',
                background: 'linear-gradient(270deg, rgba(22, 16, 12, 0.95) 0%, transparent 100%)',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            />

            {/* Continuous Marquee Row */}
            <div className="animate-marquee" style={{ gap: '50px', alignItems: 'center' }}>
              {[...brands, ...brands, ...brands].map((brand, idx) => (
                <div
                  key={idx}
                  style={{
                    fontFamily: brand.font,
                    fontWeight: brand.weight,
                    fontStyle: brand.style || 'normal',
                    fontSize: '1.15rem',
                    color: 'rgba(255, 255, 255, 0.55)',
                    letterSpacing: '-0.03em',
                    transition: 'all 0.25s ease',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#FF6B00';
                    e.target.style.textShadow = '0 0 12px rgba(249, 115, 22, 0.6)';
                    e.target.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'rgba(255, 255, 255, 0.55)';
                    e.target.style.textShadow = 'none';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  {brand.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
