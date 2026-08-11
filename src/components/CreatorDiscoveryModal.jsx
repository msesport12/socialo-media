import React, { useState } from 'react';
import { X, Search, Sparkles } from 'lucide-react';

export default function CreatorDiscoveryModal({ isOpen, onClose, onSelectCreatorForBrief, creators = [] }) {
  if (!isOpen) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState('All');

  const filteredCreators = creators.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.niche.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.niche.includes(selectedCategory);
    const matchesPlatform = selectedPlatform === 'All' || c.platform === selectedPlatform;
    return matchesSearch && matchesCategory && matchesPlatform;
  });

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3000,
        background: 'rgba(10, 7, 5, 0.88)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 20px',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '960px',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
          overflow: 'hidden',
          background: '#120D09',
          border: '1px solid rgba(249, 115, 22, 0.3)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '24px 32px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} color="#F97316" />
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFFFFF' }}>
                Creator Discovery Engine
              </h2>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Browse verified creators with real-time engagement & performance data
            </p>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: 'none',
              color: '#FFFFFF',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Filters Bar */}
        <div
          style={{
            padding: '20px 32px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            background: 'rgba(22, 16, 12, 0.5)',
          }}
        >
          {/* Search Box */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(22, 16, 12, 0.9)',
              border: '1px solid rgba(249, 115, 22, 0.25)',
              borderRadius: '12px',
              padding: '10px 16px',
            }}
          >
            <Search size={18} color="#F97316" />
            <input
              type="text"
              placeholder="Search creator name, handle, or niche..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#FFFFFF',
                outline: 'none',
                width: '100%',
                fontSize: '0.9rem',
              }}
            />
          </div>

          {/* Category & Platform Filter Pills */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
              {['All', 'Gaming', 'Fintech', 'Tech', 'Fashion', 'Lifestyle', 'Beauty'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: selectedCategory === cat ? 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)' : 'rgba(255, 255, 255, 0.05)',
                    color: selectedCategory === cat ? '#FFFFFF' : 'var(--text-muted)',
                    border: selectedCategory === cat ? '1px solid #FF6B00' : '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              {['All', 'YouTube', 'TikTok', 'Instagram'].map((plat) => (
                <button
                  key={plat}
                  onClick={() => setSelectedPlatform(plat)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: selectedPlatform === plat ? 'rgba(249, 115, 22, 0.2)' : 'transparent',
                    color: selectedPlatform === plat ? '#FB923C' : 'var(--text-muted)',
                    border: selectedPlatform === plat ? '1px solid rgba(249, 115, 22, 0.4)' : '1px solid transparent',
                  }}
                >
                  {plat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Creator Cards Grid */}
        <div style={{ padding: '24px 32px', overflowY: 'auto', flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
          {filteredCreators.map((creator) => (
            <div
              key={creator.id}
              className="glass-card"
              style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '0.98rem', fontWeight: '700', color: '#FFFFFF' }}>{creator.name}</h4>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{creator.handle}</p>
                  </div>
                </div>

                <div
                  style={{
                    display: 'inline-block',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: 'rgba(249, 115, 22, 0.15)',
                    color: '#FB923C',
                    fontSize: '0.7rem',
                    fontWeight: '600',
                    marginBottom: '16px',
                  }}
                >
                  {creator.badge || 'Verified Creator'}
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', padding: '10px', background: 'rgba(22, 16, 12, 0.7)', borderRadius: '10px', marginBottom: '16px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#FFFFFF' }}>{creator.followers}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Followers</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#4ADE80' }}>{creator.engagement}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Eng. Rate</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#F97316' }}>{creator.avgViews}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Avg Views</div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  onSelectCreatorForBrief(creator);
                  onClose();
                }}
                className="btn-primary"
                style={{ width: '100%', padding: '10px', fontSize: '0.82rem' }}
              >
                Add to Campaign
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
