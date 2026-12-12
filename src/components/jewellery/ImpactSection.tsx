import React from 'react';
import { EDITORIAL_IMPACT } from '../../data/aarhaJewelsData';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ShieldCheck, Layers, HeartHandshake, ArrowUpRight, MessageSquare } from 'lucide-react';

export const ImpactSection: React.FC = () => {
  const { navigateTo } = useAarhaJewels();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers size={18} style={{ color: 'var(--color-gold-dark)' }} />;
      case 1:
        return <ShieldCheck size={18} style={{ color: 'var(--color-gold-dark)' }} />;
      case 2:
      default:
        return <HeartHandshake size={18} style={{ color: 'var(--color-gold-dark)' }} />;
    }
  };

  return (
    <section
      id="impact"
      ref={ref}
      aria-labelledby="impact-heading"
      className={`reveal-pending ${isVisible ? 'reveal-visible' : ''}`}
      style={{
        padding: 'clamp(56px, 7vw, 100px) var(--content-padding-x)',
        backgroundColor: 'var(--color-ivory-pure)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            alignItems: 'center',
            gap: 'clamp(32px, 5vw, 72px)',
          }}
        >
          {/* Left Column: Authentic Craft Photography */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-beige)',
                boxShadow: 'var(--shadow-card)',
                aspectRatio: '4 / 5',
              }}
            >
              <img
                src={EDITORIAL_IMPACT.image}
                alt="Hand-threaded stone-bead necklace created during Aarha Jewels craft activities"
                width={600}
                height={750}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="impact-floating-badge">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '6px',
                  color: 'var(--color-teal-deep)',
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  Handmade Creative Purpose
                </span>
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--color-charcoal-muted)', lineHeight: 1.5, margin: 0 }}>
                Each piece supports creative workshops, expression, and purposeful community craft activities.
              </p>
            </div>
          </div>

          {/* Right Column: Copy & Pillars */}
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
              <ShieldCheck size={13} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
              {EDITORIAL_IMPACT.eyebrow}
            </span>

            <h2 id="impact-heading" className="section-heading" style={{ marginBottom: '16px' }}>
              {EDITORIAL_IMPACT.heading}
            </h2>

            <p
              style={{
                fontSize: '15.5px',
                lineHeight: 1.75,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '28px',
              }}
            >
              {EDITORIAL_IMPACT.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
              {EDITORIAL_IMPACT.pillars.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '16px',
                    backgroundColor: 'var(--color-ivory)',
                    borderRadius: '12px',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-ivory-pure)',
                      border: '1px solid var(--color-border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {getIcon(idx)}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '18px',
                        fontWeight: 600,
                        color: 'var(--color-teal-deep)',
                        marginBottom: '4px',
                      }}
                    >
                      {pillar.label}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: 'var(--color-charcoal-muted)', lineHeight: 1.55, margin: 0 }}>
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                paddingTop: '18px',
                borderTop: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '14px',
              }}
            >
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: 0 }}>
                *Initiative updates are shared in ongoing consultation with workshop coordinators.
              </p>

              <button
                type="button"
                onClick={() => navigateTo({ view: 'home' }, 'contact')}
                className="btn-secondary"
                style={{ padding: '9px 18px', fontSize: '11px' }}
              >
                <MessageSquare size={14} />
                <span>Connect With Our Team</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .impact-floating-badge {
          position: absolute;
          bottom: -16px;
          right: 18px;
          background-color: rgba(248, 245, 239, 0.96);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--color-border-gold);
          padding: 15px 18px;
          border-radius: 12px;
          box-shadow: var(--shadow-card);
          max-width: 280px;
        }
        @media (max-width: 768px) {
          .impact-floating-badge {
            position: static;
            margin-top: 12px;
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
