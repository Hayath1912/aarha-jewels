import React from 'react';
import { EDITORIAL_GIFT_CARDS } from '../../data/aarhaJewelsData';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Gift, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export const GiftCardsSection: React.FC = () => {
  const { setIsGiftCardModalOpen } = useAarhaJewels();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="gift-cards"
      ref={ref}
      aria-labelledby="gift-cards-heading"
      className={`reveal-pending ${isVisible ? 'reveal-visible' : ''}`}
      style={{
        padding: 'clamp(56px, 7vw, 96px) var(--content-padding-x)',
        backgroundColor: 'var(--color-ivory-pure)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto' }}>
        <div
          style={{
            backgroundColor: 'var(--color-ivory)',
            borderRadius: '20px',
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-card)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          <div style={{ position: 'relative', minHeight: '340px', backgroundColor: 'var(--color-beige-dark)' }}>
            <img
              src={EDITORIAL_GIFT_CARDS.image}
              alt="Handmade stone-bead bracelet prepared for gift presentation"
              width={640}
              height={540}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
              decoding="async"
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0, 71, 71, 0.45) 0%, transparent 60%)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                right: '20px',
                backgroundColor: 'rgba(248, 245, 239, 0.95)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                padding: '14px 18px',
                borderRadius: '12px',
                border: '1px solid var(--color-border-gold)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Sparkles size={14} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-teal-deep)' }}>
                  Thoughtful Gift Presentation
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.5 }}>
                Handmade packaging with personal dedication card (Phase 2 release).
              </p>
            </div>
          </div>

          <div
            style={{
              padding: 'clamp(28px, 5vw, 52px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
              <Gift size={13} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
              {EDITORIAL_GIFT_CARDS.eyebrow}
            </span>

            <h2 id="gift-cards-heading" className="section-heading" style={{ marginBottom: '16px' }}>
              {EDITORIAL_GIFT_CARDS.heading}
            </h2>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.72,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '24px',
              }}
            >
              {EDITORIAL_GIFT_CARDS.description}
            </p>

            <div style={{ marginBottom: '24px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--color-charcoal-subtle)',
                  display: 'block',
                  marginBottom: '10px',
                }}
              >
                Planned Denominations (Sample)
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {EDITORIAL_GIFT_CARDS.denominations.map((amount) => (
                  <span
                    key={amount}
                    className="tabular-nums"
                    style={{
                      padding: '6px 14px',
                      fontSize: '12px',
                      fontWeight: 700,
                      backgroundColor: 'var(--color-beige)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '6px',
                      color: 'var(--color-teal-deep)',
                    }}
                  >
                    ₹{amount.toLocaleString('en-IN')}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: 'var(--color-charcoal-muted)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
                <span>Redeemable towards handmade stone-bead jewellery and craft accessories</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: 'var(--color-charcoal-muted)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
                <span>Supports inclusive creative craft workshops in Phase 2</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setIsGiftCardModalOpen(true)}
                className="btn-secondary"
              >
                <span>{EDITORIAL_GIFT_CARDS.ctaText}</span>
                <ArrowRight size={15} />
              </button>
              <span style={{ fontSize: '11.5px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic' }}>
                Scheduled for Phase 2 activation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
