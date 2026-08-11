import React, { useState } from 'react';
import { X, Sliders, ArrowRight } from 'lucide-react';

export default function RoiCalculatorModal({ isOpen, onClose, onApplyToForm }) {
  if (!isOpen) return null;

  const [budget, setBudget] = useState(25000);
  const [creatorsCount, setCreatorsCount] = useState(15);
  const [goal, setGoal] = useState('Sales');

  const estimatedReach = Math.round(budget * 180);
  const estimatedEngagements = Math.round(estimatedReach * 0.085);
  const estimatedConversions = Math.round(estimatedEngagements * 0.032);
  const estimatedRevenue = Math.round(budget * (goal === 'Sales' ? 3.8 : 2.5));
  const roas = (estimatedRevenue / budget).toFixed(1);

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
          maxWidth: '750px',
          borderRadius: '24px',
          overflow: 'hidden',
          background: '#120D09',
          border: '1px solid rgba(249, 115, 22, 0.3)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px 32px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sliders size={20} color="#F97316" />
            <h2 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FFFFFF' }}>
              Interactive Campaign ROI & Reach Calculator
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: 'none',
              color: '#FFFFFF',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '32px', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '32px' }} className="calc-grid">
          {/* Controls Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Slider 1: Budget */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Campaign Budget</label>
                <span style={{ fontSize: '1.1rem', fontWeight: '800', color: '#F97316' }}>${budget.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={150000}
                step={5000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#FF6B00', cursor: 'pointer' }}
              />
            </div>

            {/* Slider 2: Creator Count */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Target Creators</label>
                <span style={{ fontSize: '1.1rem', fontWeight: '800', color: '#FB923C' }}>{creatorsCount} Creators</span>
              </div>
              <input
                type="range"
                min={3}
                max={60}
                step={1}
                value={creatorsCount}
                onChange={(e) => setCreatorsCount(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#EA580C', cursor: 'pointer' }}
              />
            </div>

            {/* Campaign Objective Select */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
                Primary Campaign Goal
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['Awareness', 'Sales', 'App Installs'].map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    style={{
                      padding: '8px',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      background: goal === g ? 'rgba(249, 115, 22, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                      color: goal === g ? '#F97316' : 'var(--text-muted)',
                      border: goal === g ? '1px solid #FF6B00' : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div
            className="glass-card"
            style={{
              padding: '24px',
              borderRadius: '16px',
              background: 'rgba(22, 16, 12, 0.7)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', letterSpacing: '0.05em' }}>
                PROJECTED CAMPAIGN PERFORMANCE
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est. Total Reach</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#FFFFFF' }}>
                  {(estimatedReach / 1000000).toFixed(2)}M+
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est. Engagements (8.5%)</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FB923C' }}>
                  {(estimatedEngagements / 1000).toFixed(1)}K+
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est. Sales / Returns</div>
                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#4ADE80' }}>
                  ${estimatedRevenue.toLocaleString()} <span style={{ fontSize: '0.8rem', color: '#4ADE80' }}>({roas}x ROAS)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                onApplyToForm({ budget: `$${budget.toLocaleString()}`, goal });
                onClose();
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '12px', fontSize: '0.85rem', marginTop: '16px' }}
            >
              Use This Budget In Form <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .calc-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
