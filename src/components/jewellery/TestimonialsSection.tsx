import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../../data/aarhaJewelsData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`reveal-pending ${isVisible ? 'reveal-visible' : ''}`}
      style={{
        padding: 'clamp(56px, 7vw, 96px) var(--content-padding-x)',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '10px' }}>
            <Quote size={12} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
            Community Voices &amp; Supporters
          </span>
          <h2 className="section-heading" style={{ marginBottom: '14px' }}>
            Reflections on Craft &amp; Purpose
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '600px',
              lineHeight: 1.65,
            }}
          >
            Notes from supporters and friends of our handmade stone-bead craft initiative.
          </p>
          <div
            style={{
              marginTop: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--color-beige)',
              padding: '4px 12px',
              borderRadius: '9999px',
              border: '1px solid var(--color-border-gold)',
              fontSize: '11px',
              color: 'var(--color-gold-dark)',
              fontWeight: 600,
            }}
          >
            <span>Placeholder Reflections — Approved customer testimonials pending client confirmation</span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--color-ivory-pure)',
            borderRadius: '20px',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
            padding: 'clamp(28px, 5vw, 52px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: '880px',
            margin: '0 auto',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-beige)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-gold-dark)',
              marginBottom: '18px',
            }}
          >
            <Quote size={20} />
          </div>

          <div style={{ display: 'flex', gap: '4px', marginBottom: '18px' }} aria-label={`${current.rating} out of 5 stars`}>
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} size={16} fill="var(--color-gold)" color="var(--color-gold)" aria-hidden="true" />
            ))}
          </div>

          <blockquote
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(19px, 2.4vw, 24px)',
              lineHeight: 1.5,
              color: 'var(--color-teal-deep)',
              fontStyle: 'italic',
              margin: '0 0 24px',
              maxWidth: '720px',
            }}
          >
            “{current.quote}”
          </blockquote>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 700,
                color: 'var(--color-charcoal)',
                letterSpacing: '0.03em',
                margin: '0 0 4px',
              }}
            >
              {current.clientName}
            </h3>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                fontSize: '12px',
                color: 'var(--color-charcoal-muted)',
              }}
            >
              <span>{current.location}</span>
              <span aria-hidden="true">•</span>
              <span style={{ color: 'var(--color-gold-dark)', fontWeight: 600 }}>{current.occasion}</span>
              <span aria-hidden="true">•</span>
              <span style={{ fontStyle: 'italic' }}>{current.craftPiece}</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              marginTop: '32px',
              paddingTop: '20px',
              borderTop: '1px solid var(--color-border)',
              gap: '12px',
            }}
          >
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '11px' }}
            >
              <ChevronLeft size={15} />
              <span>Previous</span>
            </button>

            <div style={{ display: 'flex', gap: '8px' }} role="tablist" aria-label="Select testimonial">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View reflection ${idx + 1}`}
                  style={{
                    width: idx === currentIndex ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '9999px',
                    backgroundColor: idx === currentIndex ? 'var(--color-teal)' : 'var(--color-border)',
                    transition: 'width 0.2s ease, background-color 0.2s ease',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '11px' }}
            >
              <span>Next</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
