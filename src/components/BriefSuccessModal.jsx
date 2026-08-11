import React from 'react';
import { X, CheckCircle2, Clock, Mail, Building, Sparkles } from 'lucide-react';

export default function BriefSuccessModal({ data, onClose }) {
  if (!data) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3000,
        background: 'rgba(10, 7, 5, 0.9)',
        backdropFilter: 'blur(20px)',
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
          maxWidth: '540px',
          borderRadius: '24px',
          padding: '36px',
          background: '#120D09',
          border: '1px solid rgba(249, 115, 22, 0.4)',
          boxShadow: '0 25px 50px -12px rgba(255, 107, 0, 0.3)',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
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

        {/* Success Icon */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(255, 107, 0, 0.25) 0%, rgba(234, 88, 12, 0.25) 100%)',
            border: '1px solid #F97316',
            color: '#F97316',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
          }}
        >
          <CheckCircle2 size={36} />
        </div>

        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
          Campaign Brief Received!
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
          Thank you for reaching out, <strong>{data.contactPerson}</strong>! Our strategist team is reviewing your brief.
        </p>

        {/* Reference Ticket Card */}
        <div
          style={{
            padding: '20px',
            background: 'rgba(22, 16, 12, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            textAlign: 'left',
            marginBottom: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '10px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>REFERENCE CODE</span>
            <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#F97316' }}>{data.refNumber}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
            <Building size={16} color="var(--text-muted)" /> <strong>Company:</strong> {data.companyName}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
            <Mail size={16} color="var(--text-muted)" /> <strong>Email:</strong> {data.workEmail}
          </div>
          {data.budgetRange && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#F8FAFC' }}>
              <Sparkles size={16} color="var(--text-muted)" /> <strong>Budget:</strong> {data.budgetRange}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.82rem', color: '#4ADE80', marginBottom: '24px' }}>
          <Clock size={16} /> Estimated response time: &lt; 24 Hours
        </div>

        <button
          onClick={onClose}
          className="btn-primary"
          style={{ width: '100%', padding: '12px', fontSize: '0.9rem' }}
        >
          Done
        </button>
      </div>
    </div>
  );
}
