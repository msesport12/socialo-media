import React from 'react';
import { ArrowRight, Search, Target, PieChart, Users, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero({ onOpenCreators, onOpenBrief }) {
  return (
    <section
      id="hero"
      style={{
        paddingTop: '105px',
        paddingBottom: '50px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Orange Ambient Flares */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '12%',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.22) 0%, transparent 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '8%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.18) 0%, transparent 70%)',
          filter: 'blur(70px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '36px',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left Column Content */}
          <div>
            {/* Top Pill Badge */}
            <div className="badge-pill" style={{ marginBottom: '18px' }}>
              <span className="dot"></span>
              <span>CREATOR MARKETING PLATFORM</span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)',
                fontWeight: '800',
                lineHeight: 1.15,
                marginBottom: '16px',
                color: '#FFFFFF',
              }}
            >
              Your Next Campaign Starts <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #FF9E43 0%, #FF6B00 50%, #EA580C 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                }}
              >
                With The Right Creator.
              </span>
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--text-muted)',
                marginBottom: '26px',
                maxWidth: '460px',
                lineHeight: '1.55',
              }}
            >
              Socialo Media helps brands discover the right creators, launch high-impact campaigns, and turn social influence into measurable growth.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '36px',
                flexWrap: 'wrap',
              }}
            >
              <a href="#campaign-form" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.88rem' }}>
                Start a Campaign <ArrowRight size={15} />
              </a>

              <button
                onClick={onOpenCreators}
                className="btn-secondary"
                style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              >
                <Search size={15} />
                Explore Creators
              </button>
            </div>

            {/* Feature Chips */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '24px',
              }}
              className="hero-features"
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div
                  style={{
                    padding: '6px',
                    borderRadius: '8px',
                    background: 'rgba(249, 115, 22, 0.15)',
                    color: '#FB923C',
                  }}
                >
                  <Users size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: '700', color: '#FFFFFF' }}>Creator Discovery</h4>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Find the perfect match</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div
                  style={{
                    padding: '6px',
                    borderRadius: '8px',
                    background: 'rgba(245, 158, 11, 0.15)',
                    color: '#FBBF24',
                  }}
                >
                  <Target size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: '700', color: '#FFFFFF' }}>Campaign Strategy</h4>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Data-driven approach</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div
                  style={{
                    padding: '6px',
                    borderRadius: '8px',
                    background: 'rgba(234, 88, 12, 0.15)',
                    color: '#F97316',
                  }}
                >
                  <PieChart size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: '700', color: '#FFFFFF' }}>Performance Analytics</h4>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Track what matters</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Orange Glassmorphic Dashboard Widget */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
              }}
            >
              {/* Card 1: Top Creator Match */}
              <div className="glass-card" style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>Top Creator Match</span>
                  <Sparkles size={14} color="#F97316" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ display: 'flex', marginLeft: '4px' }}>
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                      alt="Creator"
                      style={{ width: '26px', height: '26px', borderRadius: '50%', border: '2px solid #16100C', marginLeft: '-4px' }}
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                      alt="Creator"
                      style={{ width: '26px', height: '26px', borderRadius: '50%', border: '2px solid #16100C', marginLeft: '-4px' }}
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                      alt="Creator"
                      style={{ width: '26px', height: '26px', borderRadius: '50%', border: '2px solid #16100C', marginLeft: '-4px' }}
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#F97316', lineHeight: '1' }}>98%</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Match Score</div>
                  </div>
                </div>
              </div>

              {/* Card 2: Engagement Rate */}
              <div className="glass-card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '2px' }}>Engagement Rate</div>
                <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FFFFFF' }}>8.7%</div>
                <div style={{ fontSize: '0.68rem', color: '#4ADE80', display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '6px' }}>
                  <TrendingUp size={11} /> +1.6% vs last campaign
                </div>
                <svg width="100%" height="22" viewBox="0 0 100 22" fill="none">
                  <path
                    d="M0 16 Q 25 4, 50 12 T 100 4"
                    stroke="#FB923C"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Card 3: Campaign Reach */}
              <div className="glass-card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '2px' }}>Campaign Reach</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FFFFFF' }}>4.8M+</div>
                <div style={{ fontSize: '0.68rem', color: '#4ADE80', display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '6px' }}>
                  <TrendingUp size={11} /> +24.8% vs last campaign
                </div>
                <svg width="100%" height="24" viewBox="0 0 100 24" fill="none">
                  <defs>
                    <linearGradient id="orangeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 20 C 20 8, 40 22, 60 10 C 80 0, 90 16, 100 6 L 100 24 L 0 24 Z"
                    fill="url(#orangeGrad)"
                  />
                  <path
                    d="M0 20 C 20 8, 40 22, 60 10 C 80 0, 90 16, 100 6"
                    stroke="#F97316"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Card 4: Campaign ROI */}
              <div className="glass-card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '2px' }}>Campaign ROI</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FFFFFF' }}>3.7x</div>
                <div style={{ fontSize: '0.68rem', color: '#4ADE80', display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '6px' }}>
                  <TrendingUp size={11} /> +2.1x vs last campaign
                </div>
                <svg width="100%" height="24" viewBox="0 0 100 24" fill="none">
                  <defs>
                    <linearGradient id="amberGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 18 Q 30 2, 60 14 T 100 4 L 100 24 L 0 24 Z"
                    fill="url(#amberGrad)"
                  />
                  <path
                    d="M0 18 Q 30 2, 60 14 T 100 4"
                    stroke="#F59E0B"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Card - Social Proof */}
            <div
              className="glass-card"
              style={{
                marginTop: '12px',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'rgba(249, 115, 22, 0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#F97316',
                  }}
                >
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: '700', color: '#FFFFFF' }}>Trusted by 500+</h4>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Brands & Startups</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                  alt="Brand Client"
                  style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #16100C' }}
                />
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
                  alt="Brand Client"
                  style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #16100C', marginLeft: '-6px' }}
                />
                <img
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80"
                  alt="Brand Client"
                  style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #16100C', marginLeft: '-6px' }}
                />
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#281C14',
                    color: '#FB923C',
                    border: '2px solid #16100C',
                    marginLeft: '-6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.68rem',
                    fontWeight: '700',
                  }}
                >
                  +
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-features {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
