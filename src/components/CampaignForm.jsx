import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CampaignForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    workEmail: '',
    website: '',
    campaignType: '',
    budgetRange: '',
    targetAudience: '',
    campaignGoals: '',
    additionalDetails: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';
    if (!formData.workEmail.trim()) newErrors.workEmail = 'Valid work email is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF6B00', '#F97316', '#FB923C', '#FFFFFF'],
        });
      } catch (err) {
        console.log(err);
      }

      const refNumber = 'SMB-' + Math.floor(100000 + Math.random() * 900000);
      onSubmitSuccess({ ...formData, refNumber });

      setFormData({
        companyName: '',
        contactPerson: '',
        workEmail: '',
        website: '',
        campaignType: '',
        budgetRange: '',
        targetAudience: '',
        campaignGoals: '',
        additionalDetails: '',
      });
    }, 800);
  };

  return (
    <section id="campaign-form" style={{ padding: '50px 0 80px 0', position: 'relative' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '36px',
            alignItems: 'flex-start',
          }}
          className="form-grid"
        >
          {/* Left Column */}
          <div>
            <div className="badge-pill" style={{ marginBottom: '12px' }}>
              <span className="dot"></span>
              <span>START YOUR CAMPAIGN</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: '800', lineHeight: '1.15', marginBottom: '14px' }}>
              Tell Us About Your <br />
              <span className="text-gradient">Campaign Goals</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.55', marginBottom: '24px' }}>
              Fill out the form and our team of creator marketing experts will analyze your requirements and get back to you shortly with a tailored strategy proposal.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(249, 115, 22, 0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F97316' }}>
                  <CheckCircle2 size={14} />
                </div>
                <span style={{ color: '#F8FAFC', fontSize: '0.85rem' }}>Direct match with 50,000+ top creator network</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(249, 115, 22, 0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F97316' }}>
                  <CheckCircle2 size={14} />
                </div>
                <span style={{ color: '#F8FAFC', fontSize: '0.85rem' }}>Guaranteed campaign reach & ROAS targets</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(249, 115, 22, 0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F97316' }}>
                  <CheckCircle2 size={14} />
                </div>
                <span style={{ color: '#F8FAFC', fontSize: '0.85rem' }}>Dedicated campaign manager & real-time dashboard</span>
              </div>
            </div>
          </div>

          {/* Right Column Form Container */}
          <div className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Row 1: Company Name & Contact Person */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="form-row">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Your company"
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: errors.companyName ? '1px solid #EF4444' : '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                  {errors.companyName && <span style={{ color: '#EF4444', fontSize: '0.7rem', marginTop: '3px', display: 'block' }}>{errors.companyName}</span>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: errors.contactPerson ? '1px solid #EF4444' : '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                  {errors.contactPerson && <span style={{ color: '#EF4444', fontSize: '0.7rem', marginTop: '3px', display: 'block' }}>{errors.contactPerson}</span>}
                </div>
              </div>

              {/* Row 2: Work Email & Website */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="form-row">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="workEmail"
                    value={formData.workEmail}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: errors.workEmail ? '1px solid #EF4444' : '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                  {errors.workEmail && <span style={{ color: '#EF4444', fontSize: '0.7rem', marginTop: '3px', display: 'block' }}>{errors.workEmail}</span>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Row 3: Campaign Type & Budget Range */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="form-row">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Campaign Type
                  </label>
                  <select
                    name="campaignType"
                    value={formData.campaignType}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: '#16100C',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  >
                    <option value="">Select campaign type</option>
                    <option value="Influencer Marketing">Influencer Marketing</option>
                    <option value="UGC Content Creation">UGC Content Creation</option>
                    <option value="Product Seeding">Product Seeding & Reviews</option>
                    <option value="Brand Ambassadorship">Brand Ambassadorship</option>
                    <option value="App Install Campaign">App Install Campaign</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Budget Range
                  </label>
                  <select
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: '#16100C',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  >
                    <option value="">Select budget range</option>
                    <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                    <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                    <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                    <option value="$100,000+">$100,000+</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Target Audience & Campaign Goals */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="form-row">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Target Audience
                  </label>
                  <input
                    type="text"
                    name="targetAudience"
                    value={formData.targetAudience}
                    onChange={handleChange}
                    placeholder="e.g., 18-24, Gaming, USA"
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                    Campaign Goals
                  </label>
                  <select
                    name="campaignGoals"
                    value={formData.campaignGoals}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '9px 13px',
                      borderRadius: '10px',
                      background: '#16100C',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  >
                    <option value="">Select your goals</option>
                    <option value="Brand Awareness">Brand Awareness</option>
                    <option value="Direct Conversions & Sales">Direct Conversions & Sales</option>
                    <option value="App Downloads / Users">App Downloads & Installs</option>
                    <option value="High-Converting UGC Content">High-Converting UGC Assets</option>
                  </select>
                </div>
              </div>

              {/* Row 5: Additional Details */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                  Additional Details
                </label>
                <textarea
                  name="additionalDetails"
                  value={formData.additionalDetails}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Tell us more about your campaign, key messages, or anything else we should know..."
                  style={{
                    width: '100%',
                    padding: '9px 13px',
                    borderRadius: '10px',
                    background: 'rgba(22, 16, 12, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    color: '#FFFFFF',
                    fontSize: '0.85rem',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  marginTop: '4px',
                }}
              >
                {submitting ? 'Submitting Brief...' : 'Submit Campaign Brief'} <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .form-grid {
            grid-template-columns: 1fr !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
