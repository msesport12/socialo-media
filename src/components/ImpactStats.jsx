import React from 'react';
import { Eye, Heart, TrendingUp, DollarSign } from 'lucide-react';

export default function ImpactStats() {
  const stats = [
    {
      icon: <Eye size={18} color="#F97316" />,
      value: '4.8M+',
      label: 'Campaign Reach',
      growth: '+24.8% vs last campaign',
    },
    {
      icon: <Heart size={18} color="#FB923C" />,
      value: '312K+',
      label: 'Engagements',
      growth: '+18.8% vs last campaign',
    },
    {
      icon: <TrendingUp size={18} color="#F59E0B" />,
      value: '8.7%',
      label: 'Avg. Engagement',
      growth: '+1.6% vs last campaign',
    },
    {
      icon: <DollarSign size={18} color="#FF6B00" />,
      value: '3.7x',
      label: 'Campaign ROI',
      growth: '+2.1x vs last campaign',
    },
  ];

  return (
    <section style={{ padding: '50px 0', position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div className="badge-pill" style={{ marginBottom: '12px' }}>
            <span className="dot"></span>
            <span>INFLUENCE THAT PERFORMS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800' }}>
            Real Results. Real Impact.
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '18px',
          }}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '22px 18px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(249, 115, 22, 0.12)',
                  border: '1px solid rgba(249, 115, 22, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}
              >
                {stat.icon}
              </div>

              <div
                style={{
                  fontSize: '1.8rem',
                  fontWeight: '800',
                  color: '#FFFFFF',
                  lineHeight: '1.1',
                  marginBottom: '6px',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {stat.value}
              </div>

              <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: '500', marginBottom: '8px' }}>
                {stat.label}
              </div>

              <div
                style={{
                  fontSize: '0.7rem',
                  color: '#4ADE80',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span style={{ display: 'inline-block', width: '5px', height: '5px', borderRadius: '50%', background: '#4ADE80' }}></span>
                {stat.growth}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
