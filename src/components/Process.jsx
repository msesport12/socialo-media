import React from 'react';
import { MessageSquareText, UserCheck, Rocket, ChevronRight } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      icon: <MessageSquareText size={18} color="#F97316" />,
      title: 'Tell Us Your Goal',
      description: 'Share your brand, campaign goals and target audience.',
    },
    {
      num: '02',
      icon: <UserCheck size={18} color="#FB923C" />,
      title: 'We Match The Right Creators',
      description: 'We find and onboard the best creators for your campaign.',
    },
    {
      num: '03',
      icon: <Rocket size={18} color="#F59E0B" />,
      title: 'Launch, Measure & Scale',
      description: 'We launch, track performance and scale what works.',
    },
  ];

  return (
    <section id="process" style={{ padding: '50px 0', position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div className="badge-pill" style={{ marginBottom: '12px' }}>
            <span className="dot"></span>
            <span>OUR PROCESS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800' }}>
            From Brief To Impact
          </h2>
        </div>

        {/* Process Cards Container */}
        <div
          className="glass-card"
          style={{
            padding: '28px 32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            position: 'relative',
          }}
          className="process-grid"
        >
          {steps.map((step, index) => (
            <div
              key={step.num}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Header row: Icon & Number */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(249, 115, 22, 0.12)',
                    border: '1px solid rgba(249, 115, 22, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {step.icon}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.4rem',
                    fontWeight: '800',
                    color: 'rgba(249, 115, 22, 0.35)',
                  }}
                >
                  {step.num}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: '1.45' }}>
                  {step.description}
                </p>
              </div>

              {/* Connecting arrow indicator for desktop */}
              {index < steps.length - 1 && (
                <div
                  style={{
                    position: 'absolute',
                    right: '-18px',
                    top: '20px',
                    color: 'rgba(249, 115, 22, 0.3)',
                  }}
                  className="process-arrow"
                >
                  <ChevronRight size={18} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .process-grid {
            grid-template-columns: 1fr !important;
            padding: 20px !important;
          }
          .process-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
