import React from 'react';
import { EDITORIAL_IMPACT } from '../../data/aarhaJewelsData';
import { ShieldCheck, Recycle, HeartHandshake, FileText, ArrowUpRight } from 'lucide-react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';

export const ImpactSection: React.FC = () => {
  const { addToast } = useAarhaJewels();

  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Recycle size={18} style={{ color: 'var(--color-gold-dark)' }} />;
      case 1:
        return <ShieldCheck size={18} style={{ color: 'var(--color-gold-dark)' }} />;
      case 2:
      default:
        return <HeartHandshake size={18} style={{ color: 'var(--color-gold-dark)' }} />;
    }
  };

  const handleDossierRequest = (e: React.MouseEvent) => {
    e.preventDefault();
    addToast(
      'Initiative Information',
      'Detailed overview and craft workshop documentation will be shared with supporters upon initiative launch.',
      'info'
    );
  };

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 24px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            alignItems: 'center',
            gap: 'clamp(40px, 6vw, 80px)',
          }}
        >
          {/* Left Column: Editorial Workshop Photography */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-beige)',
                boxShadow: 'var(--shadow-card)',
                aspectRatio: '4 / 5',
              }}
            >
              <img
                src={EDITORIAL_IMPACT.image}
                alt="Aarha Jewels craft workshop and creative community sessions"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
                loading="lazy"
              />
            </div>

            {/* Initiative Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '20px',
                backgroundColor: 'rgba(250, 248, 245, 0.95)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid var(--color-border-focus)',
                padding: '16px 20px',
                borderRadius: '12px',
                boxShadow: 'var(--shadow-subtle)',
                maxWidth: '280px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '6px',
                  color: 'var(--color-burgundy-dark)',
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--color-gold-dark)' }} />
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
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', lineHeight: 1.5, margin: 0 }}>
                Each handmade piece supports creative workshops, expression, and purposeful community craft activities.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Copy & 3 Pillars */}
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '14px' }}>
              <ShieldCheck size={13} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
              {EDITORIAL_IMPACT.eyebrow}
            </span>

            <h2 id="impact-heading" className="section-heading" style={{ marginBottom: '18px' }}>
              {EDITORIAL_IMPACT.heading}
            </h2>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '32px',
              }}
            >
              {EDITORIAL_IMPACT.description}
            </p>

            {/* 3 Pillars List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
              {EDITORIAL_IMPACT.pillars.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    padding: '16px',
                    backgroundColor: 'var(--color-beige)',
                    borderRadius: '12px',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-ivory)',
                      border: '1px solid var(--color-border)',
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
                        fontSize: '17px',
                        fontWeight: 600,
                        color: 'var(--color-burgundy-dark)',
                        marginBottom: '4px',
                      }}
                    >
                      {pillar.label}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', lineHeight: 1.5, margin: 0 }}>
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Row: Disclaimer & Dossier Link */}
            <div
              style={{
                paddingTop: '20px',
                borderTop: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <p style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: 0 }}>
                *Initiative reports and community craft updates are published in ongoing consultation with participants.
              </p>

              <button
                onClick={handleDossierRequest}
                className="btn-secondary"
                style={{ padding: '8px 18px', fontSize: '11px' }}
              >
                <FileText size={14} />
                <span>Learn About Our Purpose</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
