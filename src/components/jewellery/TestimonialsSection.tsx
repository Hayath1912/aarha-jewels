import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../../data/aarhaJewelsData';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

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
      style={{
        padding: 'clamp(64px, 8vw, 108px) 24px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '48px',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
            <Quote size={12} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
            Community Voices & Supporters
          </span>
          <h2 className="section-heading" style={{ marginBottom: '16px' }}>
            Memoirs of Craft, Purpose & Connection
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '620px',
              lineHeight: 1.6,
            }}
          >
            Reflections and notes from individuals, workshop participants, and supporters who cherish handmade stone crafts and community initiatives.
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
              fontSize: '11px',
              color: 'var(--color-gold-dark)',
              fontWeight: 600,
            }}
          >
            <span>*Supporter Placeholders: Reflective excerpts awaiting publication confirmation from participants and client</span>
          </div>
        </div>

        {/* Testimonial Showcase Card */}
        <div
          style={{
            backgroundColor: 'var(--color-ivory-pure)',
            borderRadius: '20px',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
            padding: 'clamp(32px, 6vw, 56px)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: '920px',
            margin: '0 auto',
          }}
        >
          {/* Decorative Quote Icon */}
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-beige)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-gold-dark)',
              marginBottom: '24px',
            }}
          >
            <Quote size={22} />
          </div>

          {/* Star Rating */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} size={16} fill="var(--color-gold)" color="var(--color-gold)" />
            ))}
          </div>

          {/* Testimonial Body */}
          <blockquote
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              lineHeight: 1.5,
              color: 'var(--color-burgundy-dark)',
              fontStyle: 'italic',
              margin: '0 0 28px',
              maxWidth: '760px',
            }}
          >
            "{current.quote}"
          </blockquote>

          {/* Patron Details */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 700,
                color: 'var(--color-charcoal)',
                letterSpacing: '0.04em',
                margin: '0 0 4px',
              }}
            >
              {current.clientName}
            </h4>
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
              <span>•</span>
              <span style={{ color: 'var(--color-gold-dark)', fontWeight: 600 }}>{current.occasion}</span>
              <span>•</span>
              <span style={{ fontStyle: 'italic' }}>{current.heirloomPiece}</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              marginTop: '36px',
              paddingTop: '24px',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <button
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '9999px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                color: 'var(--color-charcoal)',
                fontSize: '12px',
                fontWeight: 600,
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-ivory)')}
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            {/* Pagination Dots */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  style={{
                    width: idx === currentIndex ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '9999px',
                    backgroundColor: idx === currentIndex ? 'var(--color-burgundy)' : 'var(--color-border)',
                    border: 'none',
                    transition: 'all 0.2s ease',
                  }}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '9999px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                color: 'var(--color-charcoal)',
                fontSize: '12px',
                fontWeight: 600,
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-ivory)')}
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
