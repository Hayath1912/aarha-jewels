import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { navigateTo } = useAarhaJewels();

  return (
    <section
      id="home"
      aria-label="Aarha Jewels handmade craftwork showcase"
      className="hero-editorial-section"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'clamp(520px, calc(100svh - var(--header-total-height)), 860px)',
        backgroundColor: '#EFE4D2',
        color: 'var(--color-charcoal)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(214, 179, 106, 0.35)',
      }}
    >
      {/* 1. Full-Bleed Sunlit Linen & Handmade Stone-Bead Flat-Lay Photography */}
      <img
        src="/images/craft/hero_flatlay_bg.jpg"
        alt="Sunlit flat-lay of handmade stone-bead necklaces, bracelets, natural wooden bead bowls, teal thread spool, and craft materials on woven linen"
        className="hero-flatlay-bg"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />

      {/* 2. Soft Luminous Center Linen Wash for Crisp Typography Readability (preserves crisp jewellery borders) */}
      <div className="hero-center-wash" aria-hidden="true" />

      {/* 3. Centered Editorial Brand & Purpose Lockup */}
      <div className="hero-centered-wrapper">
        <div className="hero-centered-card">
          {/* Decorative Gold Lotus Crest */}
          <div className="hero-ornament-row" aria-hidden="true">
            <span className="hero-gold-rule" />
            <svg
              width="28"
              height="20"
              viewBox="0 0 36 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ color: '#A37C32', flexShrink: 0 }}
            >
              <path
                d="M18 3C16.2 7.4 15.2 11.4 18 16.5C20.8 11.4 19.8 7.4 18 3Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M18 16.5C14.2 14.5 10.6 10.6 10.8 6C13.8 7.8 16.2 11.5 18 16.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M18 16.5C21.8 14.5 25.4 10.6 25.2 6C22.2 7.8 19.8 11.5 18 16.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M18 16.8C12.8 16.2 7.5 14 5.5 10.2C9.5 10.6 13.8 12.6 18 16.8Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M18 16.8C23.2 16.2 28.5 14 30.5 10.2C26.5 10.6 22.2 12.6 18 16.8Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M11 20.5H25"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </svg>
            <span className="hero-gold-rule" />
          </div>

          {/* Teal Purpose Eyebrow */}
          <p className="hero-purpose-eyebrow">
            <span aria-hidden="true" style={{ color: 'var(--color-teal-deep)' }}>❖</span>
            <span>Handcrafted with Purpose</span>
            <span aria-hidden="true" style={{ color: 'var(--color-teal-deep)' }}>❖</span>
          </p>

          {/* Editorial AARHA / JEWELS Crest */}
          <div className="hero-brand-lockup" aria-hidden="true">
            <span className="hero-brand-title">AARHA</span>
            <div className="hero-brand-sub-row">
              <span className="hero-brand-sub-line" />
              <span className="hero-brand-sub">JEWELS</span>
              <span className="hero-brand-sub-line" />
            </div>
          </div>

          {/* Main Display H1 */}
          <h1 className="hero-main-heading">
            Handmade with Creativity.
            <br />
            <span className="hero-main-heading-accent">Connected by Purpose.</span>
          </h1>

          {/* Supporting Brand Copy */}
          <p className="hero-subcopy">
            Discover handmade stone-bead jewellery and colourful craft creations,
            thoughtfully shaped by hand and brought to you through an inclusive
            creative initiative.
          </p>

          {/* Single Primary CTA */}
          <div className="hero-cta-wrap">
            <button
              type="button"
              onClick={() => navigateTo({ view: 'shop' })}
              className="hero-explore-btn"
            >
              <span>Explore the Collection</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Handmade • Creativity • Inclusion Divider */}
          <div className="hero-pillars-divider" aria-label="Core craft values">
            <span className="hero-pillar-rule" aria-hidden="true" />
            <span className="hero-pillar-labels">
              Handmade &nbsp;·&nbsp; Creativity &nbsp;·&nbsp; Inclusion
            </span>
            <span className="hero-pillar-rule" aria-hidden="true" />
          </div>

          {/* Scroll Chevron Button */}
          <a
            href="#collections"
            className="hero-down-btn"
            aria-label="Scroll down to explore collections"
          >
            <ChevronDown size={17} />
          </a>
        </div>
      </div>

      <style>{`
        .hero-flatlay-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          z-index: 1;
          pointer-events: none;
        }

        .hero-center-wash {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: radial-gradient(
            ellipse 58% 68% at 50% 50%,
            rgba(247, 240, 228, 0.88) 0%,
            rgba(247, 240, 228, 0.72) 48%,
            rgba(247, 240, 228, 0.22) 78%,
            rgba(247, 240, 228, 0.00) 100%
          );
        }

        .hero-centered-wrapper {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: var(--content-max-width);
          margin: 0 auto;
          padding: clamp(24px, 3.5vh, 44px) clamp(16px, 4vw, 36px);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .hero-centered-card {
          max-width: 660px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: heroCenterReveal 0.65s var(--ease-apple) both;
        }

        @keyframes heroCenterReveal {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-ornament-row {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }

        .hero-gold-rule {
          width: 44px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(163, 124, 50, 0.65), transparent);
        }

        .hero-purpose-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--color-teal-dark);
          margin-bottom: 10px;
        }

        .hero-brand-lockup {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 14px;
        }

        .hero-brand-title {
          font-family: var(--font-serif);
          font-size: clamp(30px, 3.6vw, 44px);
          font-weight: 500;
          letter-spacing: 0.28em;
          line-height: 1;
          color: var(--color-teal-deep);
          text-indent: 0.28em;
        }

        .hero-brand-sub-row {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 6px;
        }

        .hero-brand-sub-line {
          width: 28px;
          height: 1px;
          background-color: rgba(140, 106, 40, 0.72);
        }

        .hero-brand-sub {
          font-family: var(--font-serif);
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.42em;
          text-indent: 0.42em;
          color: #826122;
        }

        .hero-main-heading {
          font-family: var(--font-serif);
          font-size: clamp(32px, 4.15vw, 52px);
          font-weight: 500;
          line-height: 1.12;
          letter-spacing: -0.015em;
          color: #242424;
          margin-bottom: 14px;
        }

        .hero-main-heading-accent {
          color: var(--color-teal-deep);
          font-style: italic;
          font-weight: 500;
        }

        .hero-subcopy {
          font-size: clamp(14px, 1.12vw, 15.75px);
          line-height: 1.65;
          color: #2E2E2E;
          max-width: 540px;
          margin-bottom: 22px;
        }

        .hero-cta-wrap {
          margin-bottom: 18px;
        }

        .hero-explore-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 28px;
          min-height: 46px;
          border-radius: 5px;
          background-color: var(--color-teal-deep);
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          border: 1px solid rgba(214, 179, 106, 0.45);
          box-shadow: 0 8px 20px -6px rgba(0, 71, 71, 0.42), 0 2px 0 rgba(214, 179, 106, 0.55);
          cursor: pointer;
          transition: background-color 0.2s ease, transform 0.2s var(--ease-apple), box-shadow 0.2s ease;
        }

        .hero-explore-btn:hover {
          background-color: var(--color-teal);
          transform: translateY(-1px);
          box-shadow: 0 12px 24px -6px rgba(0, 95, 95, 0.48), 0 2px 0 var(--color-gold);
        }

        .hero-pillars-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          width: 100%;
          max-width: 440px;
          margin-bottom: 16px;
        }

        .hero-pillar-rule {
          flex: 1;
          height: 1px;
          background-color: rgba(140, 106, 40, 0.48);
        }

        .hero-pillar-labels {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #2B2B2B;
          white-space: nowrap;
        }

        .hero-down-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(140, 106, 40, 0.55);
          background-color: rgba(248, 245, 239, 0.72);
          color: #7A5C22;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .hero-down-btn:hover {
          background-color: var(--color-teal-deep);
          color: #FFFFFF;
          border-color: var(--color-teal-deep);
          transform: translateY(2px);
        }

        @media (max-width: 768px) {
          .hero-center-wash {
            background: radial-gradient(
              ellipse 90% 80% at 50% 50%,
              rgba(247, 240, 228, 0.92) 0%,
              rgba(247, 240, 228, 0.80) 65%,
              rgba(247, 240, 228, 0.45) 100%
            );
          }

          .hero-pillar-labels {
            font-size: 9.5px;
            letter-spacing: 0.14em;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-centered-card {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};
