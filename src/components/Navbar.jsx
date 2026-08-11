import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenCreators, onOpenRoiCalc, onCloseAllModals }) {
  const [activeTab, setActiveTab] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#hero' },
    { name: 'Services', href: '#services' },
    { name: 'Creators', href: '#creators', onClick: onOpenCreators },
    { name: 'Case Studies', href: '#casestudies' },
    { name: 'About', href: '#process' },
    { name: 'ROI Calculator', href: '#roi', onClick: onOpenRoiCalc },
  ];

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveTab(item.name);

    if (item.onClick) {
      item.onClick();
      setMobileMenuOpen(false);
      return;
    }

    // Close any active modal when navigating to a section
    if (onCloseAllModals) {
      onCloseAllModals();
    }

    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setActiveTab('Home');
    if (onCloseAllModals) {
      onCloseAllModals();
    }
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: '18px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(94%, 1240px)',
        zIndex: 1000,
        background: 'rgba(16, 11, 8, 0.78)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '9999px',
        padding: '8px 16px 8px 24px',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.6), 0 0 24px rgba(249, 115, 22, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Left: Pure Metallic SM Logo with Orange Light Sweep + Brand Name */}
      <a
        href="#hero"
        onClick={handleLogoClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          textDecoration: 'none',
        }}
      >
        <div className="logo-wrapper-pure" style={{ height: '48px', width: '60px' }}>
          <img
            src="/images/sm-logo.png"
            alt="SM Metallic Logo"
            className="logo-img-pure"
            style={{
              height: '46px',
              width: 'auto',
            }}
          />
          {/* Light sweep overlay strictly masked onto logo shape */}
          <div className="logo-sweep-overlay" />
        </div>
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: '800',
            fontSize: '1.25rem',
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
          }}
        >
          Socialo <span style={{ color: '#F97316' }}>Media</span>
        </span>
      </a>

      {/* Center: Floating Inner Pill Nav Bar */}
      <nav
        className="desktop-nav-pill"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '9999px',
          padding: '4px 6px',
        }}
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              style={{
                padding: '7px 16px',
                borderRadius: '9999px',
                color: isActive ? '#FFFFFF' : 'rgba(248, 250, 252, 0.75)',
                background: isActive ? 'linear-gradient(135deg, rgba(249, 115, 22, 0.3) 0%, rgba(234, 88, 12, 0.3) 100%)' : 'transparent',
                border: isActive ? '1px solid rgba(249, 115, 22, 0.4)' : '1px solid transparent',
                fontSize: '0.85rem',
                fontWeight: isActive ? '700' : '500',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.target.style.color = '#FFFFFF';
                  e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.target.style.color = 'rgba(248, 250, 252, 0.75)';
                  e.target.style.background = 'transparent';
                }
              }}
            >
              {item.name}
            </a>
          );
        })}
      </nav>

      {/* Right Actions: Start Campaign Button (No Sign In or Admin button visible) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="desktop-actions">
        <a
          href="#campaign-form"
          onClick={() => {
            if (onCloseAllModals) onCloseAllModals();
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '9px 24px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)',
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: '0.86rem',
            textDecoration: 'none',
            boxShadow: '0 4px 18px rgba(255, 107, 0, 0.45)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 6px 24px rgba(255, 107, 0, 0.65)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 18px rgba(255, 107, 0, 0.45)';
          }}
        >
          Start Campaign <ArrowUpRight size={15} />
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="mobile-toggle"
        style={{
          display: 'none',
          background: 'transparent',
          border: 'none',
          color: '#FFFFFF',
          cursor: 'pointer',
          padding: '4px',
        }}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 12px)',
            left: 0,
            right: 0,
            background: 'rgba(16, 11, 8, 0.96)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(249, 115, 22, 0.3)',
            borderRadius: '20px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.7)',
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              style={{
                color: '#F8FAFC',
                fontSize: '0.95rem',
                fontWeight: '500',
                padding: '8px 12px',
                borderRadius: '8px',
                textDecoration: 'none',
              }}
            >
              {item.name}
            </a>
          ))}

          <a
            href="#campaign-form"
            onClick={() => {
              setMobileMenuOpen(false);
              if (onCloseAllModals) onCloseAllModals();
            }}
            style={{
              padding: '12px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)',
              color: '#FFFFFF',
              fontWeight: '700',
              fontSize: '0.88rem',
              textAlign: 'center',
              textDecoration: 'none',
              marginTop: '6px',
            }}
          >
            Start Campaign ↗
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 992px) {
          .desktop-nav-pill, .desktop-actions {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
