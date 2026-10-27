import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { NAVIGATION_ITEMS } from '../../data/aarhaJewelsData';
import { X, Search, MapPin, Mail, Phone, ArrowRight, Shield, Package, MessageCircle, FileText, User } from 'lucide-react';

export const MobileMenuDrawer: React.FC = () => {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    setIsSearchOpen,
    setCurrentView,
    setIsOrderHistoryOpen,
    openWhatsAppModal,
    setActivePolicyModal,
    currentCustomer,
    openAuthModal,
  } = useAarhaJewels();

  if (!isMobileMenuOpen) return null;

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    setIsMobileMenuOpen(false);
    if (href === '#contact') {
      e.preventDefault();
      openWhatsAppModal();
    }
  };

  const handleSearchClick = () => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(true);
  };

  const handleOpenAdmin = () => {
    setIsMobileMenuOpen(false);
    setCurrentView('admin');
  };

  const handleOpenOrders = () => {
    setIsMobileMenuOpen(false);
    setIsOrderHistoryOpen(true);
  };

  const handleOpenAccount = () => {
    setIsMobileMenuOpen(false);
    if (currentCustomer) {
      setIsOrderHistoryOpen(true);
    } else {
      openAuthModal('signin');
    }
  };

  const handleOpenPolicy = (key: any) => {
    setIsMobileMenuOpen(false);
    setActivePolicyModal(key);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        overflow: 'hidden',
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(31, 29, 29, 0.55)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className="animate-drawer-in"
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          width: '100%',
          maxWidth: '320px',
          backgroundColor: 'var(--color-ivory-pure)',
          borderRight: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-drawer)',
          zIndex: 1002,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '24px',
          overflowY: 'auto',
        }}
      >
        <div>
          {/* Top Brand & Close */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '20px',
              borderBottom: '1px solid var(--color-border)',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '20px',
                  letterSpacing: '0.2em',
                  color: 'var(--color-burgundy-dark)',
                  fontWeight: 600,
                  display: 'block',
                }}
              >
                AARHA JEWELS
              </span>
              <span
                style={{
                  fontSize: '8px',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold-dark)',
                  display: 'block',
                }}
              >
                Handmade Creations
              </span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              style={{
                padding: '6px',
                borderRadius: '50%',
                color: 'var(--color-charcoal-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick Search Button */}
          <div style={{ paddingTop: '18px', paddingBottom: '10px' }}>
            <button
              onClick={handleSearchClick}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                backgroundColor: 'var(--color-beige)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '13px',
                color: 'var(--color-charcoal-muted)',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Search size={14} style={{ color: 'var(--color-burgundy)' }} />
                Search creations...
              </span>
              <ArrowRight size={13} style={{ color: 'var(--color-charcoal-subtle)' }} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile Navigation" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '12px 0' }}>
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '17px',
                  color: 'var(--color-burgundy-dark)',
                  textDecoration: 'none',
                  padding: '9px 0',
                  borderBottom: '1px solid var(--color-border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{item.label}</span>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-gold-dark)', fontFamily: 'var(--font-sans)' }}>
                  View
                </span>
              </a>
            ))}
          </nav>

          {/* Mobile Admin, Account & Orders Shortcuts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '10px' }}>
            <button
              onClick={handleOpenAccount}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--color-charcoal)',
              }}
            >
              <User size={15} style={{ color: 'var(--color-burgundy)' }} />
              <span>{currentCustomer ? `Account: ${currentCustomer.fullName}` : 'Patron Account / Sign In'}</span>
            </button>

            <button
              onClick={handleOpenOrders}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--color-charcoal)',
              }}
            >
              <Package size={15} style={{ color: 'var(--color-burgundy)' }} />
              <span>My Demonstration Orders</span>
            </button>

            <button
              onClick={handleOpenAdmin}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid var(--color-gold)',
                backgroundColor: 'var(--color-beige)',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-burgundy-dark)',
              }}
            >
              <Shield size={15} style={{ color: 'var(--color-gold-dark)' }} />
              <span>Initiative Admin Portal</span>
            </button>
          </div>
        </div>

        {/* Policies and Contact */}
        <div style={{ paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px', fontSize: '11px' }}>
            <button onClick={() => handleOpenPolicy('shipping')} style={{ color: 'var(--color-charcoal-muted)', padding: 0 }}>
              Shipping Policy
            </button>
            <span>•</span>
            <button onClick={() => handleOpenPolicy('cancellation')} style={{ color: 'var(--color-burgundy)', fontWeight: 600, padding: 0 }}>
              No-Cancellation Policy
            </button>
            <span>•</span>
            <button onClick={() => handleOpenPolicy('privacy')} style={{ color: 'var(--color-charcoal-muted)', padding: 0 }}>
              Privacy
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={12} style={{ color: 'var(--color-gold-dark)' }} />
              <span>Community Workshop Hub</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={12} style={{ color: 'var(--color-gold-dark)' }} />
              <span>+91 98470 12345</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
