import React, { useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { PolicyKey } from '../../types/jewellery';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { X, Shield, FileText, Truck, AlertTriangle, RotateCcw, PhoneCall, ExternalLink } from 'lucide-react';

export const PolicyModal: React.FC = () => {
  const { activePolicyModal, setActivePolicyModal, policies, navigateTo } = useAarhaJewels();
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(dialogRef, !!activePolicyModal);

  if (!activePolicyModal) return null;

  const currentPolicyKey: PolicyKey = activePolicyModal;
  const policy = policies[currentPolicyKey];

  const policyTabs: { key: PolicyKey; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { key: 'shipping', label: 'Shipping', icon: Truck },
    { key: 'cancellation', label: 'Cancellation', icon: AlertTriangle },
    { key: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
    { key: 'privacy', label: 'Privacy', icon: Shield },
    { key: 'terms', label: 'Terms', icon: FileText },
    { key: 'grievance', label: 'Contact & Grievance', icon: PhoneCall },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="modal-overlay"
      style={{ zIndex: 1050 }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setActivePolicyModal(null)}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '780px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <span style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold-dark)', display: 'block' }}>
              {policy.eyebrow}
            </span>
            <h2
              id="policy-modal-title"
              style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-teal-deep)', margin: '2px 0 0', fontWeight: 600 }}
            >
              {policy.title}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={() => {
                setActivePolicyModal(null);
                navigateTo({ view: 'policy', policyKey: currentPolicyKey });
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', color: 'var(--color-teal)', fontWeight: 700 }}
            >
              <span>Full Page</span>
              <ExternalLink size={12} />
            </button>
            <button
              type="button"
              onClick={() => setActivePolicyModal(null)}
              aria-label="Close policy dialog"
              style={{ padding: '6px', borderRadius: '50%', color: 'var(--color-charcoal-muted)' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Policies"
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-beige)',
            overflowX: 'auto',
          }}
        >
          {policyTabs.map((tab) => {
            const isActive = tab.key === currentPolicyKey;
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePolicyModal(tab.key)}
                style={{
                  padding: '11px 16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '12px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  color: isActive ? 'var(--color-teal-deep)' : 'var(--color-charcoal-muted)',
                  borderBottom: isActive ? '2px solid var(--color-teal)' : '2px solid transparent',
                }}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {policy.clientReviewNotice && (
            <div
              style={{
                backgroundColor: 'var(--color-beige)',
                borderRadius: '10px',
                padding: '12px 16px',
                border: '1px solid var(--color-border-gold)',
                fontSize: '12px',
                color: 'var(--color-teal-deep)',
                fontWeight: 600,
                marginBottom: '20px',
                lineHeight: 1.55,
              }}
            >
              {policy.clientReviewNotice}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {policy.sections.map((sec, idx) => (
              <div
                key={sec.heading}
                style={{
                  paddingBottom: '14px',
                  borderBottom: idx < policy.sections.length - 1 ? '1px solid var(--color-border)' : 'none',
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--color-teal-deep)', marginBottom: '6px' }}>
                  {sec.heading}
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: 'var(--color-charcoal-muted)', margin: '0 0 8px' }}>
                  {sec.body}
                </p>
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {sec.bullets.map((b) => (
                      <li key={b} style={{ fontSize: '12.5px', color: 'var(--color-charcoal)' }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid var(--color-border)', fontSize: '11.5px', color: 'var(--color-charcoal-subtle)' }}>
            Status: {policy.lastUpdated} • Aarha Jewels Initiative
          </div>
        </div>

        <div
          style={{
            padding: '14px 24px',
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button type="button" onClick={() => setActivePolicyModal(null)} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
