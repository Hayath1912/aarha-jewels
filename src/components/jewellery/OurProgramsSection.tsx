import React from 'react';
import { EDITORIAL_PROGRAMS } from '../../data/aarhaJewelsData';
import { ArrowUpRight, Compass } from 'lucide-react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';

export const OurProgramsSection: React.FC = () => {
  const { addToast } = useAarhaJewels();

  const handleProgramClick = (title: string) => {
    addToast('Workshop Sessions', `Information on "${title}" will be accessible as community programs develop.`, 'info');
  };

  return (
    <section
      id="our-programs"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 24px',
        backgroundColor: 'var(--color-beige)',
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
          {/* Left: Program Overview & List */}
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '14px' }}>
              <Compass size={13} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
              {EDITORIAL_PROGRAMS.eyebrow}
            </span>

            <h2 className="section-heading" style={{ marginBottom: '18px' }}>
              {EDITORIAL_PROGRAMS.heading}
            </h2>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '36px',
              }}
            >
              {EDITORIAL_PROGRAMS.description}
            </p>

            {/* Program Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '36px' }}>
              {EDITORIAL_PROGRAMS.programs.map((prog, idx) => (
                <div
                  key={prog.title}
                  onClick={() => handleProgramClick(prog.title)}
                  style={{
                    backgroundColor: 'var(--color-ivory)',
                    borderRadius: '14px',
                    padding: '20px 24px',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-subtle)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s var(--ease-apple), box-shadow 0.2s var(--ease-apple)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--color-gold-dark)', fontWeight: 700 }}>
                        0{idx + 1}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '18px',
                          fontWeight: 600,
                          color: 'var(--color-burgundy-dark)',
                          margin: 0,
                        }}
                      >
                        {prog.title}
                      </h3>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.5 }}>
                      {prog.summary}
                    </p>
                  </div>
                  <ArrowUpRight size={18} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
                </div>
              ))}
            </div>

            <button
              onClick={() => handleProgramClick('Our Programs Overview')}
              style={{
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-burgundy-dark)',
                borderBottom: '1px solid var(--color-gold)',
                paddingBottom: '3px',
                transition: 'color 0.2s ease',
              }}
            >
              {EDITORIAL_PROGRAMS.ctaText} →
            </button>
          </div>

          {/* Right: Atmospheric Image */}
          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              aspectRatio: '4 / 5',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-ivory)',
            }}
          >
            <img
              src={EDITORIAL_PROGRAMS.image}
              alt="Handmade stone jewellery and craft activities workshop"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
