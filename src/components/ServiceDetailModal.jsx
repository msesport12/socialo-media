import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

export default function ServiceDetailModal({ service, onClose }) {
  if (!service) return null;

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
          maxWidth: '600px',
          borderRadius: '24px',
          overflow: 'hidden',
          background: '#120D09',
          border: '1px solid rgba(249, 115, 22, 0.3)',
          padding: '32px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <div className="badge-pill" style={{ marginBottom: '12px' }}>
              <span className="dot"></span>
              <span>{service.badge}</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FFFFFF' }}>{service.title}</h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: 'none',
              color: '#FFFFFF',
              width: '32px',
              height: '32px',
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

        <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '24px' }}>
          {service.detailText}
        </p>

        <div style={{ padding: '20px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '12px' }}>What's Included:</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
              <Check size={16} color="#F97316" /> Dedicated strategy & account lead
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
              <Check size={16} color="#F97316" /> Full rights to organic & paid whitelisting content
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
              <Check size={16} color="#F97316" /> Automated compliance & FTC guideline check
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
              <Check size={16} color="#F97316" /> Guaranteed campaign timeline & SLA guarantees
            </li>
          </ul>
        </div>

        <a
          href="#campaign-form"
          onClick={onClose}
          className="btn-primary"
          style={{ width: '100%', padding: '12px', fontSize: '0.9rem', textDecoration: 'none' }}
        >
          Book {service.title} Strategy <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}
