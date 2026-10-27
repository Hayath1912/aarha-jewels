import React from 'react';
import { FEATURED_COLLECTIONS } from '../../data/aarhaJewelsData';
import { ArrowUpRight } from 'lucide-react';

export const FeaturedCollections: React.FC = () => {
  return (
    <section
      id="collections"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 24px',
        backgroundColor: 'var(--color-beige)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: 'clamp(36px, 5vw, 56px)',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
            Craft Categories
          </span>
          <h2 className="section-heading" style={{ marginBottom: '16px' }}>
            Handmade Collections
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '560px',
              lineHeight: 1.6,
            }}
          >
            Explore handmade creations by craft type, from strung stone necklaces and bead bracelets to individually assembled stone earrings and rings.
          </p>
        </div>

        {/* 4 Collection Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {FEATURED_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="interactive-card"
              style={{
                backgroundColor: 'var(--color-ivory)',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-subtle)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s var(--ease-apple), box-shadow 0.3s var(--ease-apple)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
              }}
            >
              {/* Image Frame */}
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
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s var(--ease-apple)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  loading="lazy"
                />

                {/* Subtle top indicator */}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(250, 248, 245, 0.85)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-burgundy-dark)',
                  }}
                >
                  <ArrowUpRight size={16} />
                </div>
              </div>

              {/* Text Info */}
              <div style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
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
                    color: 'var(--color-burgundy-dark)',
                    marginBottom: '8px',
                    lineHeight: 1.25,
                  }}
                >
                  {col.title}
                </h3>

                <p
                  style={{
                    fontSize: '13px',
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
                    fontWeight: 600,
                    color: 'var(--color-burgundy)',
                  }}
                >
                  <span>Explore Silhouette</span>
                  <span style={{ color: 'var(--color-charcoal-subtle)', fontWeight: 400 }}>
                    {col.itemCount} Designs
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
