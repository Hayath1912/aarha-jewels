import React from 'react';
import { EDITORIAL_STORY } from '../../data/aarhaJewelsData';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

export const OurStorySection: React.FC = () => {
  const { navigateTo } = useAarhaJewels();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="our-story"
      ref={ref}
      className={`reveal-pending ${isVisible ? 'reveal-visible' : ''}`}
      style={{
        padding: 'clamp(56px, 7vw, 100px) var(--content-padding-x)',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max-width)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          alignItems: 'center',
          gap: 'clamp(32px, 5vw, 72px)',
        }}
      >
        {/* Left: Craft Workshop Image */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '18px',
              overflow: 'hidden',
              aspectRatio: '4 / 3',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-beige)',
            }}
          >
            <img
              src={EDITORIAL_STORY.image}
              alt="Handmade stone-bead jewellery craft table with sorted beads and threads"
              width={800}
              height={600}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
              decoding="async"
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '14px',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                borderRadius: '12px',
                pointerEvents: 'none',
              }}
            />
          </div>

          <div className="story-floating-note">
            <span
              style={{
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--color-gold)',
                fontWeight: 700,
                display: 'block',
              }}
            >
              Handmade Detail
            </span>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '15.5px',
                lineHeight: 1.35,
                display: 'block',
                marginTop: '4px',
              }}
            >
              Each piece carries the imagination and personal touch of its maker.
            </span>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div style={{ maxWidth: '600px' }}>
          <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
            {EDITORIAL_STORY.eyebrow}
          </span>

          <h2 className="section-heading" style={{ marginBottom: '20px' }}>
            {EDITORIAL_STORY.heading}
          </h2>

          <p
            style={{
              fontSize: '15.5px',
              lineHeight: 1.8,
              color: 'var(--color-charcoal-muted)',
              marginBottom: '16px',
            }}
          >
            {EDITORIAL_STORY.paragraphOne}
          </p>

          <p
            style={{
              fontSize: '15.5px',
              lineHeight: 1.8,
              color: 'var(--color-charcoal-muted)',
              marginBottom: '30px',
            }}
          >
            {EDITORIAL_STORY.paragraphTwo}
          </p>

          <button
            type="button"
            onClick={() => navigateTo({ view: 'shop' })}
            className="btn-secondary"
          >
            <span>{EDITORIAL_STORY.ctaText}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <style>{`
        .story-floating-note {
          position: absolute;
          bottom: -18px;
          right: 20px;
          background-color: var(--color-teal-deep);
          color: var(--color-ivory-pure);
          padding: 14px 18px;
          border-radius: 14px;
          box-shadow: var(--shadow-hover);
          border: 1px solid var(--color-gold);
          max-width: 250px;
        }
        @media (max-width: 768px) {
          .story-floating-note {
            position: static;
            margin-top: 12px;
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
