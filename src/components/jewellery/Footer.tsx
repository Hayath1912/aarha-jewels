import React from 'react';
import { ArrowUp, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { NAVIGATION_ITEMS } from '../../data/aarhaJewelsData';
import { PolicyKey } from '../../types/jewellery';

export const Footer: React.FC = () => {
  const {
    setActivePolicyModal,
    openWhatsAppModal,
    navigateTo,
    currentCustomer,
    openAuthModal,
    siteConfig,
  } = useAarhaJewels();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPolicy = (key: PolicyKey) => {
    setActivePolicyModal(key);
  };

  return (
    <footer
      aria-label="Aarha Jewels Site Footer"
      style={{
        backgroundColor: 'var(--color-ivory)',
        borderTop: '1px solid var(--color-border)',
        padding: '56px var(--content-padding-x) 32px',
        color: 'var(--color-charcoal)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
            paddingBottom: '40px',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          {/* Brand Column */}
          <div style={{ maxWidth: '340px' }}>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ view: 'home' });
              }}
              style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '14px' }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '24px',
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
                  fontSize: '9.5px',
                  letterSpacing: '0.26em',
                  color: 'var(--color-gold-dark)',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  display: 'block',
                  marginTop: '3px',
                }}
              >
                HANDMADE STONE &amp; CRAFT INITIATIVE
              </span>
            </a>
            <p
              style={{
                fontSize: '13.5px',
                lineHeight: 1.65,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '14px',
              }}
            >
              Handmade stone-bead jewellery and craft accessories created through inclusive hands-on activities, celebrating creativity, dignity, and personal expression.
            </p>
            <p style={{ fontSize: '11.5px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: 0 }}>
              {siteConfig.businessName}
            </p>
          </div>

          {/* Explore & Account Links */}
          <div>
            <h3
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-teal-deep)',
                marginBottom: '16px',
              }}
            >
              Explore &amp; Account
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.route || item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.route === '/shop') navigateTo({ view: 'shop' });
                      else if (item.href === '#home') navigateTo({ view: 'home' });
                      else navigateTo({ view: 'home' }, item.href.replace('#', ''));
                    }}
                    className="footer-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (currentCustomer && currentCustomer.role === 'customer') {
                      navigateTo({ view: 'account' });
                    } else {
                      openAuthModal('signin');
                    }
                  }}
                  className="footer-link"
                >
                  {currentCustomer ? 'My Account & Orders' : 'Sign In / Create Account'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo({ view: 'admin' })}
                  className="footer-link"
                  style={{ color: 'var(--color-gold-dark)', fontWeight: 700 }}
                >
                  Staff / Admin Portal →
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-teal-deep)',
                marginBottom: '16px',
              }}
            >
              Policies &amp; Support
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <button type="button" onClick={() => handleOpenPolicy('shipping')} className="footer-link">
                  Shipping &amp; Delivery Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleOpenPolicy('cancellation')} className="footer-link">
                  Order &amp; Cancellation Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleOpenPolicy('returns')} className="footer-link">
                  Return &amp; Refund Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleOpenPolicy('privacy')} className="footer-link">
                  Privacy &amp; Data Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleOpenPolicy('terms')} className="footer-link">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleOpenPolicy('grievance')} className="footer-link">
                  Contact &amp; Grievance Information
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-teal-deep)',
                marginBottom: '16px',
              }}
            >
              Contact Details
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{siteConfig.businessAddress}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Mail size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{siteConfig.supportEmail}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Phone size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{siteConfig.supportPhone}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openWhatsAppModal()}
              style={{
                marginTop: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(21, 128, 61, 0.09)',
                border: '1px solid rgba(21, 128, 61, 0.35)',
                color: '#166534',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            fontSize: '12px',
            color: 'var(--color-charcoal-subtle)',
          }}
        >
          <p style={{ margin: 0 }}>© {new Date().getFullYear()} Aarha Jewels Initiative. All rights reserved.</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => navigateTo({ view: 'policy', policyKey: 'privacy' })} className="footer-link-sm">
              Privacy
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => navigateTo({ view: 'policy', policyKey: 'returns' })} className="footer-link-sm">
              Returns
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => navigateTo({ view: 'policy', policyKey: 'terms' })} className="footer-link-sm">
              Terms
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={scrollToTop}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--color-teal-deep)',
                fontSize: '12px',
                fontWeight: 700,
              }}
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link {
          font-size: 13.5px;
          color: var(--color-charcoal-muted);
          text-decoration: none;
          text-align: left;
          padding: 0;
          transition: color 0.15s ease;
        }
        .footer-link:hover {
          color: var(--color-teal);
        }
        .footer-link-sm {
          color: var(--color-charcoal-subtle);
          padding: 0;
          font-size: 12px;
        }
        .footer-link-sm:hover {
          color: var(--color-teal);
        }
      `}</style>
    </footer>
  );
};
