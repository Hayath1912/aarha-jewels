import React from 'react';
import { ArrowUp, Mail, MapPin, Phone, Shield, FileText, Truck, AlertTriangle } from 'lucide-react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { NAVIGATION_ITEMS } from '../../data/aarhaJewelsData';
import { PolicyKey } from '../../types/jewellery';

export const Footer: React.FC = () => {
  const { setActivePolicyModal, setIsOrderHistoryOpen, openWhatsAppModal, setCurrentView } = useAarhaJewels();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPolicy = (key: PolicyKey, e: React.MouseEvent) => {
    e.preventDefault();
    setActivePolicyModal(key);
  };

  return (
    <footer
      aria-label="Aarha Jewels Site Footer"
      style={{
        backgroundColor: 'var(--color-ivory)',
        borderTop: '1px solid var(--color-border)',
        padding: '64px 24px 36px',
        color: 'var(--color-charcoal)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Main Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          {/* Brand Col */}
          <div style={{ maxWidth: '340px' }}>
            <a href="#home" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '16px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '24px',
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
                  fontSize: '9px',
                  letterSpacing: '0.3em',
                  color: 'var(--color-gold-dark)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginTop: '2px',
                }}
              >
                HANDMADE STONE & CRAFT INITIATIVE
              </span>
            </a>
            <p
              style={{
                fontSize: '13px',
                lineHeight: 1.6,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '16px',
              }}
            >
              Handmade jewellery and stone crafts created through purposeful hands-on creative activities, celebrating imagination, dignity, and personal expression.
            </p>
            <p style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: 0 }}>
              *Community workshop initiatives and creative sessions. Contact details awaiting client confirmation.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-burgundy-dark)',
                marginBottom: '18px',
              }}
            >
              Explore Initiative
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (item.href === '#contact') {
                        e.preventDefault();
                        openWhatsAppModal();
                      }
                    }}
                    style={{
                      fontSize: '13px',
                      color: 'var(--color-charcoal-muted)',
                      textDecoration: 'none',
                      transition: 'color 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal-muted)')}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={() => setIsOrderHistoryOpen(true)}
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-charcoal-muted)',
                    textAlign: 'left',
                    padding: 0,
                    transition: 'color 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal-muted)')}
                >
                  My Demonstration Orders
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('admin')}
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-gold-dark)',
                    fontWeight: 600,
                    textAlign: 'left',
                    padding: 0,
                  }}
                >
                  Initiative Admin Portal →
                </button>
              </li>
            </ul>
          </div>

          {/* Client Concierge & Legal Policies */}
          <div>
            <h4
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-burgundy-dark)',
                marginBottom: '18px',
              }}
            >
              Initiative Policies
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <button
                  onClick={(e) => handleOpenPolicy('shipping', e)}
                  style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', textAlign: 'left', padding: 0 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal-muted)')}
                >
                  Careful Packing & Shipping Policy
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleOpenPolicy('cancellation', e)}
                  style={{ fontSize: '13px', color: 'var(--color-burgundy)', fontWeight: 600, textAlign: 'left', padding: 0 }}
                >
                  Handmade Order & No-Cancellation Policy *
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleOpenPolicy('privacy', e)}
                  style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', textAlign: 'left', padding: 0 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal-muted)')}
                >
                  Supporter Privacy & Confidentiality
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleOpenPolicy('terms', e)}
                  style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', textAlign: 'left', padding: 0 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal-muted)')}
                >
                  Initiative Terms & Craft Guidelines
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Atelier Contact */}
          <div>
            <h4
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-burgundy-dark)',
                marginBottom: '18px',
              }}
            >
              Contact Initiative
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
                <span>Community Craft Workshop [Location awaiting confirmation]</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
                <a
                  href="mailto:contact@aarhajewels.com"
                  style={{ color: 'var(--color-charcoal-muted)', textDecoration: 'none' }}
                >
                  contact@aarhajewels.com [Awaiting confirmation]
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
                <span>+91 98470 12345 [Awaiting confirmation]</span>
              </div>
            </div>

            <button
              onClick={() => openWhatsAppModal()}
              style={{
                marginTop: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(37, 211, 102, 0.1)',
                border: '1px solid rgba(37, 211, 102, 0.3)',
                color: '#15803d',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <span>Connect on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div
          style={{
            paddingTop: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '12px',
            color: 'var(--color-charcoal-subtle)',
          }}
        >
          <p style={{ margin: 0 }}>© {new Date().getFullYear()} Aarha Jewels Initiative. All rights reserved.</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={(e) => handleOpenPolicy('privacy', e)}
              style={{ color: 'var(--color-charcoal-subtle)', padding: 0 }}
            >
              Privacy
            </button>
            <span>•</span>
            <button
              onClick={(e) => handleOpenPolicy('cancellation', e)}
              style={{ color: 'var(--color-charcoal-subtle)', padding: 0 }}
            >
              No-Cancellation
            </button>
            <span>•</span>
            <button
              onClick={(e) => handleOpenPolicy('terms', e)}
              style={{ color: 'var(--color-charcoal-subtle)', padding: 0 }}
            >
              Terms
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--color-charcoal-muted)',
                fontSize: '12px',
                fontWeight: 600,
              }}
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
