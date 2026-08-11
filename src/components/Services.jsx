import React from 'react';
import { UserCheck, Target, Rocket, BarChart3, ArrowRight } from 'lucide-react';

export default function Services({ onSelectService }) {
  const services = [
    {
      id: 'discovery',
      icon: <UserCheck size={20} color="#F97316" />,
      title: 'Creator Discovery',
      description: 'Find creators who align with your brand, audience and campaign goals.',
      badge: 'Discovery',
      detailText: 'AI-driven matchmaking connecting your brand with over 50,000+ vetted creators across TikTok, Instagram, and YouTube. Filter by demographic data, audience authenticity score, and previous performance metrics.',
    },
    {
      id: 'strategy',
      icon: <Target size={20} color="#FB923C" />,
      title: 'Campaign Strategy',
      description: 'We craft data-driven strategies designed to maximize impact and conversions.',
      badge: 'Strategy',
      detailText: 'Tailored creative briefs, campaign positioning, angle testing, and offer structures built specifically to turn viewer attention into high-value customer acquisitions.',
    },
    {
      id: 'management',
      icon: <Rocket size={20} color="#F59E0B" />,
      title: 'Campaign Management',
      description: 'End-to-end management including outreach, content, approvals and publishing.',
      badge: 'Management',
      detailText: 'Full hands-off execution: contract negotiations, product seeding logistics, script writing, compliance review, content rights management, and scheduled publishing.',
    },
    {
      id: 'analytics',
      icon: <BarChart3 size={20} color="#FF6B00" />,
      title: 'Performance & Analytics',
      description: 'Track real results with advanced analytics and optimize for maximum ROI.',
      badge: 'Analytics',
      detailText: 'Real-time client portal with live campaign tracking, custom promo code attribution, pixel setup, ROAS calculation, and full media asset library download rights.',
    },
  ];

  return (
    <section id="services" style={{ padding: '60px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '36px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <div className="badge-pill" style={{ marginBottom: '12px' }}>
              <span className="dot"></span>
              <span>OUR SERVICES</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800', lineHeight: '1.2' }}>
              Everything You Need To <br />
              <span className="text-gradient">Scale Your Creator Marketing</span>
            </h2>
            <p style={{ marginTop: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              From creator discovery to performance tracking, we handle everything so you can focus on growth.
            </p>
          </div>

          <button
            onClick={() => onSelectService(services[0])}
            className="btn-secondary"
            style={{ padding: '9px 18px', fontSize: '0.85rem' }}
          >
            Explore All Services <ArrowRight size={14} />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '18px',
          }}
        >
          {services.map((service) => (
            <div
              key={service.id}
              className="glass-card"
              style={{
                padding: '22px 18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                position: 'relative',
              }}
            >
              <div>
                {/* Icon Container */}
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(249, 115, 22, 0.12)',
                    border: '1px solid rgba(249, 115, 22, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {service.icon}
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '8px', color: '#FFFFFF' }}>
                  {service.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: '1.5', marginBottom: '20px' }}>
                  {service.description}
                </p>
              </div>

              <button
                onClick={() => onSelectService(service)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#F97316',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'gap 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.gap = '8px')}
                onMouseLeave={(e) => (e.currentTarget.style.gap = '4px')}
              >
                Learn More <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
