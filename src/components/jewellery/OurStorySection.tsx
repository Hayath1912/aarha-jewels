import React from 'react';
import { EDITORIAL_STORY } from '../../data/aarhaJewelsData';
import { ArrowRight } from 'lucide-react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';

export const OurStorySection: React.FC = () => {
  const { addToast } = useAarhaJewels();

  const handleStoryExplore = () => {
    addToast('Our Story', 'Full initiative documentary and craft workshop memoirs will be shared upon project launch.', 'info');
  };

  return (
    <section
      id="our-story"
      style={{
        padding: 'clamp(60px, 8vw, 110px) 24px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: 'clamp(40px, 6vw, 80px)',
        }}
      >
        {/* Left: Large Editorial Image Frame */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              aspectRatio: '4 / 3',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-beige)',
            }}
          >
            <img
              src={EDITORIAL_STORY.image}
              alt="Handmade stone jewellery craft session in workshop"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              loading="lazy"
            />
            {/* Ambient Gold Border Accent */}
            <div
              style={{
                position: 'absolute',
                inset: '16px',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '12px',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Floating Inset Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: '-20px',
              right: '24px',
              backgroundColor: 'var(--color-burgundy-dark)',
              color: 'var(--color-ivory)',
              padding: '14px 20px',
              borderRadius: '14px',
              boxShadow: 'var(--shadow-hover)',
              border: '1px solid var(--color-gold-dark)',
              maxWidth: '240px',
            }}
          >
            <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-gold)', fontWeight: 700, display: 'block' }}>
              Handmade Detail
            </span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', lineHeight: 1.3, display: 'block', marginTop: '4px' }}>
              Each piece carries the imagination and personal touch of its maker.
            </span>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div style={{ maxWidth: '600px' }}>
          <span className="section-eyebrow" style={{ marginBottom: '14px' }}>
            {EDITORIAL_STORY.eyebrow}
          </span>

          <h2 className="section-heading" style={{ marginBottom: '24px' }}>
            {EDITORIAL_STORY.heading}
          </h2>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--color-charcoal-muted)',
              marginBottom: '18px',
            }}
          >
            {EDITORIAL_STORY.paragraphOne}
          </p>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--color-charcoal-muted)',
              marginBottom: '36px',
            }}
          >
            {EDITORIAL_STORY.paragraphTwo}
          </p>

          <button
            onClick={handleStoryExplore}
            className="interactive-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 28px',
              backgroundColor: 'transparent',
              color: 'var(--color-burgundy-dark)',
              border: '1px solid var(--color-burgundy)',
              borderRadius: '9999px',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-burgundy)';
              e.currentTarget.style.color = 'var(--color-ivory)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--color-burgundy-dark)';
            }}
          >
            <span>{EDITORIAL_STORY.ctaText}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};
