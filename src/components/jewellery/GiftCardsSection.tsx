import React from 'react';
import { EDITORIAL_GIFT_CARDS } from '../../data/aarhaJewelsData';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { Gift, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export const GiftCardsSection: React.FC = () => {
  const { setIsGiftCardModalOpen } = useAarhaJewels();

  return (
    <section
      id="gift-cards"
      aria-labelledby="gift-cards-heading"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 24px',
        backgroundColor: 'var(--color-beige)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div
          style={{
            backgroundColor: 'var(--color-ivory)',
            borderRadius: '20px',
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-card)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          }}
        >
          {/* Visual Presentation Column */}
          <div style={{ position: 'relative', minHeight: '380px', backgroundColor: 'var(--color-beige-dark)' }}>
            <img
              src={EDITORIAL_GIFT_CARDS.image}
              alt="Aarha Jewels handmade gift box and artisan presentation"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              loading="lazy"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(74, 21, 37, 0.45) 0%, transparent 60%)',
                pointerEvents: 'none',
              }}
            />

            {/* Keepsake Packaging Pill */}
            <div
              style={{
                position: 'absolute',
                bottom: '24px',
                left: '24px',
                right: '24px',
                backgroundColor: 'rgba(250, 248, 245, 0.94)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                padding: '16px 20px',
                borderRadius: '12px',
                border: '1px solid var(--color-border-gold)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Sparkles size={14} style={{ color: 'var(--color-gold-dark)' }} />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-burgundy-dark)' }}>
                  Thoughtful Gift Presentation
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.5 }}>
                Includes handwritten personal note card & thoughtful handmade packaging.
              </p>
            </div>
          </div>

          {/* Details & CTA Column */}
          <div
            style={{
              padding: 'clamp(32px, 5vw, 56px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span className="section-eyebrow" style={{ marginBottom: '14px' }}>
              <Gift size={13} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
              {EDITORIAL_GIFT_CARDS.eyebrow}
            </span>

            <h2 id="gift-cards-heading" className="section-heading" style={{ marginBottom: '16px' }}>
              {EDITORIAL_GIFT_CARDS.heading}
            </h2>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '28px',
              }}
            >
              {EDITORIAL_GIFT_CARDS.description}
            </p>

            {/* Denominations Preview */}
            <div style={{ marginBottom: '28px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--color-charcoal-subtle)',
                  display: 'block',
                  marginBottom: '10px',
                }}
              >
                Curated Gift Denominations
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {EDITORIAL_GIFT_CARDS.denominations.map((amount) => (
                  <span
                    key={amount}
                    style={{
                      padding: '6px 14px',
                      fontSize: '12px',
                      fontWeight: 600,
                      backgroundColor: 'var(--color-beige)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '6px',
                      color: 'var(--color-burgundy-dark)',
                    }}
                  >
                    ₹{amount.toLocaleString('en-IN')}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
                <span>Valid towards all handmade stone jewellery and artisanal craft pieces</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
                <span>Supports purposeful community creative workshops with every token</span>
              </div>
            </div>

            {/* Discover Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setIsGiftCardModalOpen(true)}
                className="btn-primary"
                style={{ padding: '14px 28px' }}
              >
                <span>{EDITORIAL_GIFT_CARDS.ctaText}</span>
                <ArrowRight size={15} />
              </button>
              <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic' }}>
                *Inquire or customize a community gift denomination
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
