import React from 'react';
import { EDITORIAL_PROGRAMS } from '../../data/aarhaJewelsData';
import { Compass, ArrowUpRight } from 'lucide-react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const OurProgramsSection: React.FC = () => {
  const { addToast, navigateTo } = useAarhaJewels();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const handleProgramClick = (title: string) => {
    addToast(
      'Phase 2 Preview',
      `Detailed schedules for "${title}" will launch in Phase 2. Use Contact below for workshop enquiries.`,
      'info'
    );
  };

  return (
    <section
      id="our-programs"
      ref={ref}
      className={`reveal-pending ${isVisible ? 'reveal-visible' : ''}`}
      style={{
        padding: 'clamp(56px, 7vw, 96px) var(--content-padding-x)',
        backgroundColor: 'var(--color-beige)',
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
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
              <Compass size={13} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
              {EDITORIAL_PROGRAMS.eyebrow}
            </span>

            <h2 className="section-heading" style={{ marginBottom: '16px' }}>
              {EDITORIAL_PROGRAMS.heading}
            </h2>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.72,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '28px',
              }}
            >
              {EDITORIAL_PROGRAMS.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
              {EDITORIAL_PROGRAMS.programs.map((prog, idx) => (
                <button
                  key={prog.title}
                  type="button"
                  onClick={() => handleProgramClick(prog.title)}
                  className="interactive-card"
                  style={{
                    backgroundColor: 'var(--color-ivory-pure)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-subtle)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '14px',
                    textAlign: 'left',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span className="tabular-nums" style={{ fontSize: '11px', color: 'var(--color-gold-dark)', fontWeight: 700 }}>
                        0{idx + 1}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '18px',
                          fontWeight: 600,
                          color: 'var(--color-teal-deep)',
                          margin: 0,
                        }}
                      >
                        {prog.title}
                      </h3>
                    </div>
                    <p style={{ fontSize: '13.5px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.55 }}>
                      {prog.summary}
                    </p>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateTo({ view: 'home' }, 'contact')}
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-teal-deep)',
                borderBottom: '1.5px solid var(--color-gold)',
                paddingBottom: '4px',
              }}
            >
              Enquire About Workshops →
            </button>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: '18px',
              overflow: 'hidden',
              aspectRatio: '4 / 5',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-ivory)',
            }}
          >
            <img
              src={EDITORIAL_PROGRAMS.image}
              alt="Handmade stone-bead crafting table during Aarha Jewels creative sessions"
              width={600}
              height={750}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
