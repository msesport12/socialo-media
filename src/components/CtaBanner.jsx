import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section style={{ padding: '20px 0 50px 0' }}>
      <div className="container">
        <div
          className="glass-card"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, rgba(255, 107, 0, 0.25) 0%, rgba(234, 88, 12, 0.25) 100%)',
            border: '1px solid rgba(249, 115, 22, 0.4)',
            boxShadow: '0 10px 32px rgba(255, 107, 0, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Orange Ambient Flare */}
          <div
            style={{
              position: 'absolute',
              top: '-40%',
              right: '-5%',
              width: '280px',
              height: '280px',
              background: 'radial-gradient(circle, rgba(249, 115, 22, 0.35) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ maxWidth: '550px', position: 'relative', zIndex: 1 }}>
            <h2
              style={{
                fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                fontWeight: '800',
                color: '#FFFFFF',
                marginBottom: '8px',
              }}
            >
              Ready To Build Your Next Creator Campaign?
            </h2>
            <p style={{ color: 'rgba(248, 250, 252, 0.85)', fontSize: '0.9rem' }}>
              Tell us what you're trying to achieve. We'll help you find the right creators and strategy.
            </p>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <a
              href="#campaign-form"
              className="btn-primary"
              style={{
                padding: '12px 24px',
                fontSize: '0.9rem',
                boxShadow: '0 6px 24px rgba(255, 107, 0, 0.5)',
              }}
            >
              Start Your Campaign <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
