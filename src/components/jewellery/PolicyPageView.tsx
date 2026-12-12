import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { PolicyKey } from '../../types/jewellery';
import { ArrowLeft } from 'lucide-react';

export const PolicyPageView: React.FC<{ policyKey: PolicyKey }> = ({ policyKey }) => {
  const { policies, navigateTo } = useAarhaJewels();
  const policy = policies[policyKey];

  const allKeys: { key: PolicyKey; label: string }[] = [
    { key: 'shipping', label: 'Shipping & Delivery' },
    { key: 'cancellation', label: 'Cancellation' },
    { key: 'returns', label: 'Returns & Refunds' },
    { key: 'privacy', label: 'Privacy Policy' },
    { key: 'terms', label: 'Terms & Conditions' },
    { key: 'grievance', label: 'Contact & Grievance' },
  ];

  return (
    <section style={{ padding: '40px var(--content-padding-x) 84px', maxWidth: '960px', margin: '0 auto' }}>
      <button
        type="button"
        onClick={() => navigateTo({ view: 'home' })}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          fontWeight: 700,
          color: 'var(--color-teal-deep)',
          marginBottom: '20px',
        }}
      >
        <ArrowLeft size={15} />
        <span>Back to Storefront</span>
      </button>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
        {allKeys.map((tab) => {
          const active = tab.key === policyKey;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => navigateTo({ view: 'policy', policyKey: tab.key })}
              style={{
                padding: '8px 14px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                border: '1px solid',
                borderColor: active ? 'var(--color-teal)' : 'var(--color-border)',
                backgroundColor: active ? 'var(--color-teal)' : 'var(--color-ivory-pure)',
                color: active ? '#ffffff' : 'var(--color-charcoal)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <article
        style={{
          backgroundColor: 'var(--color-ivory-pure)',
          borderRadius: '18px',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-card)',
          padding: 'clamp(24px, 4vw, 48px)',
        }}
      >
        <span className="section-eyebrow" style={{ marginBottom: '8px' }}>
          {policy.eyebrow}
        </span>
        <h1 className="section-heading" style={{ marginBottom: '18px' }}>
          {policy.title}
        </h1>

        {policy.clientReviewNotice && (
          <div
            style={{
              backgroundColor: 'var(--color-beige)',
              borderRadius: '10px',
              padding: '14px 16px',
              border: '1px solid var(--color-border-gold)',
              fontSize: '12.5px',
              color: 'var(--color-teal-deep)',
              fontWeight: 600,
              marginBottom: '24px',
            }}
          >
            {policy.clientReviewNotice}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {policy.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 600, color: 'var(--color-teal-deep)', marginBottom: '8px' }}>
                {sec.heading}
              </h2>
              <p style={{ fontSize: '14.5px', lineHeight: 1.72, color: 'var(--color-charcoal-muted)', marginBottom: '8px' }}>
                {sec.body}
              </p>
              {sec.bullets && (
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {sec.bullets.map((b) => (
                    <li key={b} style={{ fontSize: '13.5px', color: 'var(--color-charcoal)' }}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};
