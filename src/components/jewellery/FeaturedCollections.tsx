import React from 'react';
import { FEATURED_COLLECTIONS } from '../../data/aarhaJewelsData';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ArrowUpRight } from 'lucide-react';

export const FeaturedCollections: React.FC = () => {
  const { setSelectedCategoryFilter, navigateTo } = useAarhaJewels();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const handleSelectCollection = (categoryKey: string) => {
    setSelectedCategoryFilter(categoryKey);
    navigateTo({ view: 'home' }, 'shop');
  };

  return (
    <section
      id="collections"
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
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: 'clamp(32px, 4.5vw, 52px)',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '10px' }}>
            Craft Categories
          </span>
          <h2 className="section-heading" style={{ marginBottom: '14px' }}>
            Handmade Collections
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '580px',
              lineHeight: 1.65,
            }}
          >
            Explore handmade creations by craft type — from hand-threaded stone necklaces and bead bracelets to individually assembled earrings and rings.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}
        >
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => handleSelectCollection(col.categoryKey)}
              className="interactive-card"
              style={{
                backgroundColor: 'var(--color-ivory-pure)',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-subtle)',
                display: 'flex',
                flexDirection: 'column',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 5',
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-beige-dark)',
                }}
              >
                <img
                  src={col.image}
                  alt={col.title}
                  width={480}
                  height={600}
                  className="card-image-zoom"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                  loading="lazy"
                  decoding="async"
                />

                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(248, 245, 239, 0.92)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-teal-deep)',
                    border: '1px solid var(--color-border-gold)',
                  }}
                >
                  <ArrowUpRight size={16} />
                </div>
              </div>

              <div style={{ padding: '22px 20px', flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--color-gold-dark)',
                    marginBottom: '6px',
                  }}
                >
                  {col.tagline}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '22px',
                    fontWeight: 600,
                    color: 'var(--color-teal-deep)',
                    marginBottom: '8px',
                    lineHeight: 1.25,
                  }}
                >
                  {col.title}
                </h3>

                <p
                  style={{
                    fontSize: '13.5px',
                    color: 'var(--color-charcoal-muted)',
                    lineHeight: 1.6,
                    marginBottom: '16px',
                    flex: 1,
                  }}
                >
                  {col.description}
                </p>

                <div
                  style={{
                    paddingTop: '12px',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--color-teal)',
                    width: '100%',
                  }}
                >
                  <span>Browse {col.title}</span>
                  <span style={{ color: 'var(--color-gold-dark)' }}>→</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
