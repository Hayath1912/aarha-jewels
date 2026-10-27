import React from 'react';
import { ArrowRight, Sparkles, Heart, Users, Leaf, ChevronDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="hero-immersive-section"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'clamp(640px, calc(100vh - 74px), 920px)',
        backgroundColor: '#23060F',
        color: 'var(--color-ivory)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(117, 93, 60, 0.2)',
      }}
    >
      {/* 1. Full-bleed Background Image */}
      <img
        src="/images/craft/hero_banner.jpg"
        alt="Hands crafting handmade stone bead jewellery on an artisanal workshop table"
        className="hero-bg-image"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />

      {/* 2. Layered Luxury Gradients for Uncompromised Text Readability */}
      <div className="hero-gradient-overlay" aria-hidden="true" />
      <div className="hero-vignette-overlay" aria-hidden="true" />

      {/* 3. Hero Content Container */}
      <div className="hero-content-wrapper">
        <div className="hero-text-block">
          {/* Eyebrow */}
          <div style={{ marginBottom: '16px' }}>
            <span className="hero-eyebrow">
              <Sparkles size={13} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
              HANDMADE STONE BEAD JEWELLERY & CRAFT INITIATIVE
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-headline">
            Handmade with
            <br />
            Creativity. Connected
            <br />
            <span className="hero-headline-accent">by Purpose.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="hero-supporting-text">
            Discover handmade bead jewellery and colourful creations, thoughtfully crafted by hand
            and brought to you through a purpose-driven initiative.
          </p>

          {/* CTAs */}
          <div className="hero-cta-group">
            {/* Primary CTA */}
            <a
              href="#shop"
              className="interactive-btn hero-primary-btn"
            >
              <span>Explore Our Creations</span>
              <ArrowRight size={15} style={{ color: 'var(--color-gold-light)', transition: 'transform 0.2s ease' }} className="hero-arrow-icon" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#our-story"
              className="hero-secondary-btn"
            >
              Discover Our Story
            </a>
          </div>

          {/* Trust Footnote */}
          <div className="hero-trust-row">
            <div className="hero-trust-item">
              <Heart size={18} style={{ color: 'var(--color-gold)', flexShrink: 0 }} strokeWidth={1.8} aria-hidden="true" />
              <div className="hero-trust-text">
                <strong>Handmade</strong>
                <span>Creations</span>
              </div>
            </div>

            <div className="hero-trust-separator" aria-hidden="true" />

            <div className="hero-trust-item">
              <Users size={18} style={{ color: 'var(--color-gold)', flexShrink: 0 }} strokeWidth={1.8} aria-hidden="true" />
              <div className="hero-trust-text">
                <strong>Purpose-Driven</strong>
                <span>Initiative</span>
              </div>
            </div>

            <div className="hero-trust-separator" aria-hidden="true" />

            <div className="hero-trust-item">
              <Leaf size={18} style={{ color: 'var(--color-gold)', flexShrink: 0 }} strokeWidth={1.8} aria-hidden="true" />
              <div className="hero-trust-text">
                <strong>Supports</strong>
                <span>Creative Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Delicate Scroll Down Indicator */}
      <a
        href="#collections"
        className="hero-scroll-indicator"
        aria-label="Scroll down to handcrafted collections"
      >
        <ChevronDown size={18} />
      </a>

      {/* Scoped Responsive Styles & Apple Physical Transitions */}
      <style>{`
        .hero-immersive-section {
          position: relative;
        }

        .hero-bg-image {
          position: absolute;
          top: 0;
          bottom: 0;
          right: 0;
          width: 75%;
          min-width: 820px;
          height: 100%;
          object-fit: cover;
          object-position: 25% 40%;
          z-index: 1;
          pointer-events: none;
        }

        /* Directional gradient matching reference photo: solid deep burgundy on left, smooth fade revealing hands and craft table */
        .hero-gradient-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            #20060F 0%,
            #20060F 28%,
            rgba(32, 6, 15, 0.94) 42%,
            rgba(32, 6, 15, 0.60) 60%,
            rgba(32, 6, 15, 0.15) 80%,
            rgba(32, 6, 15, 0.0) 100%
          );
        }

        /* Subtle top atmospheric blend to integrate seamlessly with the header */
        .hero-vignette-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(
            180deg,
            rgba(28, 5, 13, 0.40) 0%,
            rgba(28, 5, 13, 0) 20%,
            rgba(28, 5, 13, 0) 80%,
            rgba(28, 5, 13, 0.25) 100%
          );
        }

        .hero-content-wrapper {
          position: relative;
          z-index: 3;
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
          padding: clamp(48px, 7vh, 88px) clamp(24px, 5vw, 64px) clamp(40px, 6vh, 64px);
          display: flex;
          align-items: center;
        }

        .hero-text-block {
          max-width: 540px;
          animation: heroFadeIn 0.7s var(--ease-apple) forwards;
        }

        @keyframes heroFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-eyebrow {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E7D8C5;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .hero-headline {
          font-family: var(--font-serif);
          font-size: clamp(34px, 4.4vw, 54px);
          line-height: 1.15;
          letter-spacing: -0.018em;
          font-weight: 500;
          color: var(--color-ivory);
          margin-bottom: 20px;
          text-shadow: 0 2px 24px rgba(0, 0, 0, 0.4);
        }

        .hero-headline-accent {
          color: #D4AF37;
          font-style: italic;
          font-weight: 400;
          display: inline-block;
          text-shadow: 0 2px 20px rgba(212, 175, 55, 0.3);
        }

        .hero-supporting-text {
          font-size: clamp(14.5px, 1.25vw, 16.5px);
          line-height: 1.7;
          color: rgba(250, 248, 245, 0.88);
          margin-bottom: 36px;
          max-width: 500px;
          text-shadow: 0 1px 12px rgba(0, 0, 0, 0.35);
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
          margin-bottom: 40px;
        }

        .hero-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 30px;
          background-color: #2D0A16;
          color: var(--color-ivory);
          text-decoration: none;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          border: 1px solid rgba(212, 175, 55, 0.5);
          box-shadow: 0 4px 18px rgba(18, 3, 8, 0.5);
          transition: background-color 0.25s var(--ease-apple), border-color 0.25s var(--ease-apple), transform 0.15s var(--ease-apple), box-shadow 0.25s var(--ease-apple);
        }

        .hero-primary-btn:hover {
          background-color: var(--color-burgundy-light);
          border-color: #D4AF37;
          box-shadow: 0 6px 24px rgba(74, 21, 37, 0.4);
          transform: translateY(-1px);
        }

        .hero-primary-btn:hover .hero-arrow-icon {
          transform: translateX(3px);
        }

        .hero-secondary-btn {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: var(--color-ivory);
          text-decoration: none;
          border-bottom: 1px solid rgba(212, 175, 55, 0.7);
          padding-bottom: 3px;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .hero-secondary-btn:hover {
          color: #E7D8C5;
          border-color: var(--color-ivory);
        }

        .hero-trust-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: clamp(14px, 2.5vw, 32px);
          padding-top: 22px;
          border-top: 1px solid rgba(197, 168, 128, 0.24);
        }

        .hero-trust-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hero-trust-text {
          font-size: 10.5px;
          line-height: 1.35;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .hero-trust-text strong {
          color: var(--color-ivory);
          display: block;
          font-weight: 600;
        }

        .hero-trust-text span {
          color: rgba(250, 248, 245, 0.72);
          display: block;
        }

        .hero-trust-separator {
          width: 1px;
          height: 24px;
          background-color: rgba(197, 168, 128, 0.24);
        }

        .hero-scroll-indicator {
          position: absolute;
          bottom: 22px;
          left: 50%;
          transform: translateX(-50%);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(212, 175, 55, 0.45);
          background-color: rgba(45, 10, 22, 0.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #D4AF37;
          text-decoration: none;
          z-index: 3;
          transition: all 0.2s ease;
        }

        .hero-scroll-indicator:hover {
          background-color: rgba(74, 21, 37, 0.85);
          border-color: #E7D8C5;
          color: var(--color-ivory);
          transform: translateX(-50%) translateY(2px);
        }

        /* Responsive Breakpoints */
        @media (max-width: 900px) {
          .hero-gradient-overlay {
            background: linear-gradient(
              180deg,
              rgba(28, 5, 13, 0.92) 0%,
              rgba(36, 7, 17, 0.86) 60%,
              rgba(36, 7, 17, 0.70) 100%
            );
          }

          .hero-bg-image {
            object-position: 50% center;
          }

          .hero-text-block {
            max-width: 100%;
          }

          .hero-scroll-indicator {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .hero-content-wrapper {
            padding: 44px 20px 56px;
          }

          .hero-cta-group {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            margin-bottom: 32px;
          }

          .hero-primary-btn {
            width: 100%;
            justify-content: center;
          }

          .hero-trust-separator {
            display: none;
          }

          .hero-trust-row {
            gap: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-text-block {
            animation: none !important;
          }
          .hero-primary-btn:hover {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
};

