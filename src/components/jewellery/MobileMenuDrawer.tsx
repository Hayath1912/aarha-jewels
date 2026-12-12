import React, { useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { NAVIGATION_ITEMS } from '../../data/aarhaJewelsData';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { PolicyKey } from '../../types/jewellery';
import { X, Search, MapPin, Phone, ArrowRight, Package, User, Shield } from 'lucide-react';

export const MobileMenuDrawer: React.FC = () => {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    setIsSearchOpen,
    navigateTo,
    setActivePolicyModal,
    currentCustomer,
    openAuthModal,
    siteConfig,
  } = useAarhaJewels();

  const drawerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(drawerRef, isMobileMenuOpen);

  if (!isMobileMenuOpen) return null;

  const handleNavClick = (item: (typeof NAVIGATION_ITEMS)[number]) => {
    setIsMobileMenuOpen(false);
    if (item.route === '/shop') {
      navigateTo({ view: 'shop' });
    } else if (item.href === '#home') {
      navigateTo({ view: 'home' });
    } else {
      navigateTo({ view: 'home' }, item.href.replace('#', ''));
    }
  };

  const handleOpenPolicy = (key: PolicyKey) => {
    setIsMobileMenuOpen(false);
    setActivePolicyModal(key);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="drawer-overlay"
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={drawerRef}
        tabIndex={-1}
        className="animate-drawer-in-left"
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
          padding: '22px',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '16px',
              borderBottom: '1px solid var(--color-border)',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '20px',
                  letterSpacing: '0.18em',
                  color: 'var(--color-teal-deep)',
                  fontWeight: 600,
                  display: 'block',
                }}
              >
                AARHA JEWELS
              </span>
              <span
                style={{
                  fontSize: '8.5px',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold-dark)',
                  fontWeight: 700,
                  display: 'block',
                }}
              >
                Handmade Craft Initiative
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              style={{ padding: '6px', borderRadius: '50%', color: 'var(--color-charcoal-muted)' }}
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ paddingTop: '16px', paddingBottom: '8px' }}>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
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
                <Search size={14} style={{ color: 'var(--color-teal)' }} aria-hidden="true" />
                <span>Search creations...</span>
              </span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" style={{ display: 'flex', flexDirection: 'column', gap: '2px', padding: '10px 0' }}>
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '18px',
                  color: 'var(--color-teal-deep)',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--color-border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                <span>{item.label}</span>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gold-dark)', fontFamily: 'var(--font-sans)', fontWeight: 700 }}>
                  Go
                </span>
              </button>
            ))}
          </nav>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '12px' }}>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (currentCustomer && currentCustomer.role === 'customer') {
                  navigateTo({ view: 'account' });
                } else {
                  openAuthModal('signin');
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--color-charcoal)',
              }}
            >
              <User size={15} style={{ color: 'var(--color-teal)' }} aria-hidden="true" />
              <span>{currentCustomer ? `Account: ${currentCustomer.fullName}` : 'Sign In / Create Account'}</span>
            </button>

            {currentCustomer && currentCustomer.role === 'customer' && (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigateTo({ view: 'account' });
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: 'var(--color-charcoal)',
                }}
              >
                <Package size={15} style={{ color: 'var(--color-teal)' }} aria-hidden="true" />
                <span>My Orders &amp; Tracking</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigateTo({ view: 'admin' });
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--color-border-gold)',
                backgroundColor: 'var(--color-beige)',
                fontSize: '12.5px',
                fontWeight: 700,
                color: 'var(--color-teal-deep)',
              }}
            >
              <Shield size={15} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
              <span>Staff / Admin Portal</span>
            </button>
          </div>
        </div>

        <div style={{ paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px', fontSize: '11px' }}>
            <button type="button" onClick={() => handleOpenPolicy('shipping')} style={{ color: 'var(--color-charcoal-muted)' }}>
              Shipping
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => handleOpenPolicy('returns')} style={{ color: 'var(--color-charcoal-muted)' }}>
              Returns
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => handleOpenPolicy('privacy')} style={{ color: 'var(--color-charcoal-muted)' }}>
              Privacy
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => handleOpenPolicy('grievance')} style={{ color: 'var(--color-teal)', fontWeight: 700 }}>
              Grievance
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={12} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
              <span>{siteConfig.businessAddress}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={12} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
              <span>{siteConfig.supportPhone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
