import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function CaseStudies({ onSelectCaseStudy }) {
  const caseStudies = [
    {
      id: 'free-fire',
      category: 'Gaming Campaign',
      title: 'Free Fire Tournament',
      image: '/images/free-fire.png',
      metric1Label: 'Reach',
      metric1Value: '2.4M+',
      metric2Label: 'Engagement',
      metric2Value: '18.6%',
      client: 'Garena Free Fire',
      duration: '4 Weeks',
      overview: 'Activated 45 top gaming creators to stream live tournament matches and host exclusive in-game giveaway challenges.',
      creatorsCount: '45 Twitch & YouTube Streamers',
      totalConversions: '185,000+ Tournament Registrations',
      roi: '4.2x ROAS',
    },
    {
      id: 'fintech-app',
      category: 'App Launch',
      title: 'Fintech App Launch',
      image: '/images/fintech-app.png',
      metric1Label: 'Installs',
      metric1Value: '340K+',
      metric2Label: 'ROI',
      metric2Value: '3.4x',
      client: 'Neobank Global',
      duration: '6 Weeks',
      overview: 'Engineered a viral TikTok and Instagram Reels campaign demonstrating fast digital account setup and smart cashback perks.',
      creatorsCount: '30 Tech & Personal Finance Creators',
      totalConversions: '340,000+ App Downloads',
      roi: '3.4x Client Target',
    },
    {
      id: 'lifestyle-drive',
      category: 'Creator Campaign',
      title: 'Lifestyle Influencer Drive',
      image: '/images/lifestyle.png',
      metric1Label: 'Impressions',
      metric1Value: '6.8M+',
      metric2Label: 'Engagement',
      metric2Value: '9.2%',
      client: 'Luxe Wear International',
      duration: '8 Weeks',
      overview: 'Curated 60 high-aesthetic fashion & lifestyle influencers for an seasonal lookbook campaign with direct tracking promo codes.',
      creatorsCount: '60 Fashion & Lifestyle Creators',
      totalConversions: '$1.2M+ Direct Sales Volume',
      roi: '5.1x ROAS',
    },
  ];

  return (
    <section id="casestudies" style={{ padding: '60px 0', position: 'relative' }}>
      <div className="container">
        {/* Header */}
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
          <div>
            <div className="badge-pill" style={{ marginBottom: '12px' }}>
              <span className="dot"></span>
              <span>CASE STUDIES</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800' }}>
              Campaigns That <br />
              <span className="text-gradient">Made An Impact</span>
            </h2>
          </div>

          <button
            onClick={() => onSelectCaseStudy(caseStudies[0])}
            className="btn-secondary"
            style={{ padding: '9px 18px', fontSize: '0.85rem' }}
          >
            View All Case Studies <ArrowRight size={14} />
          </button>
        </div>

        {/* 3 Case Study Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {caseStudies.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectCaseStudy(item)}
              className="glass-card"
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Card Image Container */}
              <div
                style={{
                  height: '170px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: '#16100C',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                />

                {/* Category Pill Tag */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(10, 7, 5, 0.8)',
                    backdropFilter: 'blur(6px)',
                    border: '1px solid rgba(249, 115, 22, 0.3)',
                    color: '#FF6B00',
                    padding: '3px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.68rem',
                    fontWeight: '700',
                  }}
                >
                  {item.category}
                </div>

                {/* Arrow Icon */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'rgba(10, 7, 5, 0.8)',
                    backdropFilter: 'blur(6px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ArrowUpRight size={15} />
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '14px' }}>
                  {item.title}
                </h3>

                {/* Key Metrics Row */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#F97316' }}>
                      {item.metric1Value}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {item.metric1Label}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#F97316' }}>
                      {item.metric2Value}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {item.metric2Label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
