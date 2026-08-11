import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CaseStudyModal({ caseStudy, onClose }) {
  if (!caseStudy) return null;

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
          maxWidth: '700px',
          maxHeight: '88vh',
          overflowY: 'auto',
          borderRadius: '24px',
          background: '#120D09',
          border: '1px solid rgba(249, 115, 22, 0.3)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
        }}
      >
        {/* Banner Header */}
        <div style={{ height: '220px', position: 'relative' }}>
          <img
            src={caseStudy.image}
            alt={caseStudy.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16, 11, 8, 0.3) 0%, #120D09 100%)' }} />

          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'rgba(10, 7, 5, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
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
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '32px' }}>
          <div className="badge-pill" style={{ marginBottom: '12px' }}>
            <span className="dot"></span>
            <span>{caseStudy.category}</span>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
            {caseStudy.title}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
            Client: <strong style={{ color: '#F8FAFC' }}>{caseStudy.client}</strong> | Duration: <strong style={{ color: '#F8FAFC' }}>{caseStudy.duration}</strong>
          </p>

          {/* Stats Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              padding: '20px',
              background: 'rgba(22, 16, 12, 0.8)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              marginBottom: '24px',
            }}
          >
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#F97316' }}>{caseStudy.metric1Value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{caseStudy.metric1Label}</div>
            </div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FB923C' }}>{caseStudy.metric2Value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{caseStudy.metric2Label}</div>
            </div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#4ADE80' }}>{caseStudy.roi}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Return Metric</div>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '8px' }}>Campaign Overview</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>{caseStudy.overview}</p>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '12px' }}>Key Deliverables</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={16} color="#F97316" />
                <span style={{ fontSize: '0.88rem', color: '#F8FAFC' }}>Activated {caseStudy.creatorsCount}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={16} color="#F97316" />
                <span style={{ fontSize: '0.88rem', color: '#F8FAFC' }}>Achieved {caseStudy.totalConversions}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={16} color="#F97316" />
                <span style={{ fontSize: '0.88rem', color: '#F8FAFC' }}>Exceeded target client ROI benchmark by over 40%</span>
              </div>
            </div>
          </div>

          <a
            href="#campaign-form"
            onClick={onClose}
            className="btn-primary"
            style={{ width: '100%', padding: '12px', fontSize: '0.9rem', textDecoration: 'none' }}
          >
            Launch Similar Campaign <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
