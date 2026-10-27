import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { POLICIES_DATA } from '../../data/aarhaJewelsData';
import { PolicyKey } from '../../types/jewellery';
import { X, Shield, FileText, Truck, AlertTriangle } from 'lucide-react';

export const PolicyModal: React.FC = () => {
  const { activePolicyModal, setActivePolicyModal } = useAarhaJewels();

  if (!activePolicyModal) return null;

  const currentPolicyKey: PolicyKey = activePolicyModal;
  const policy = POLICIES_DATA[currentPolicyKey];

  const policyTabs: { key: PolicyKey; label: string; icon: any }[] = [
    { key: 'shipping', label: 'Shipping & Delivery', icon: Truck },
    { key: 'cancellation', label: 'Handmade No-Cancellation', icon: AlertTriangle },
    { key: 'privacy', label: 'Privacy & Discretion', icon: Shield },
    { key: 'terms', label: 'Terms & Guidelines', icon: FileText },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1050,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(31, 29, 29, 0.65)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={() => setActivePolicyModal(null)}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '760px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1051,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 28px',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-dark)',
                display: 'block',
              }}
            >
              {policy.eyebrow}
            </span>
            <h2
              id="policy-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--color-burgundy-dark)',
                margin: '2px 0 0',
                fontWeight: 600,
              }}
            >
              {policy.title}
            </h2>
          </div>

          <button
            onClick={() => setActivePolicyModal(null)}
            aria-label="Close policy viewer"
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

        {/* Tab Switcher */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-beige)',
            overflowX: 'auto',
          }}
        >
          {policyTabs.map((tab) => {
            const isActive = tab.key === currentPolicyKey;
            return (
              <button
                key={tab.key}
                onClick={() => setActivePolicyModal(tab.key)}
                style={{
                  padding: '12px 18px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: isActive ? 'var(--color-burgundy)' : 'var(--color-charcoal-muted)',
                  borderBottom: isActive ? '2px solid var(--color-burgundy)' : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <tab.icon size={14} style={{ color: isActive ? 'var(--color-burgundy)' : 'var(--color-gold-dark)' }} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px' }}>
          {/* Client Review Disclaimer Alert */}
          {policy.clientReviewNotice && (
            <div
              style={{
                backgroundColor: 'var(--color-beige)',
                borderRadius: '10px',
                padding: '12px 16px',
                border: '1px solid rgba(197, 168, 128, 0.4)',
                fontSize: '11px',
                color: 'var(--color-burgundy-dark)',
                fontWeight: 600,
                marginBottom: '24px',
                lineHeight: 1.5,
              }}
            >
              {policy.clientReviewNotice}
            </div>
          )}

          {/* Policy Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {policy.sections.map((sec, idx) => (
              <div key={idx} style={{ paddingBottom: '16px', borderBottom: idx < policy.sections.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '17px',
                    fontWeight: 600,
                    color: 'var(--color-burgundy-dark)',
                    marginBottom: '8px',
                  }}
                >
                  {sec.heading}
                </h3>
                <p
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.65,
                    color: 'var(--color-charcoal-muted)',
                    margin: '0 0 10px',
                  }}
                >
                  {sec.body}
                </p>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} style={{ fontSize: '12px', color: 'var(--color-charcoal)' }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-border)', fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
            Last Revision: {policy.lastUpdated} • Aarha Jewels Initiative Legal & Community Guidelines
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '16px 28px',
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button
            onClick={() => setActivePolicyModal(null)}
            className="btn-primary"
            style={{ padding: '9px 24px', fontSize: '11px' }}
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};
