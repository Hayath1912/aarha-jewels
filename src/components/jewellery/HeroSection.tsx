import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  Heart,
  Users,
  Leaf,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ChevronDown,
} from 'lucide-react';
import { HERO_SLIDES } from '../../config/siteConfig';

export const HeroSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  });
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  });

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setIsPaused(true);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goToNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goToNext]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Aarha Jewels handmade craftwork showcase"
      className="hero-immersive-section"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'clamp(520px, calc(100svh - var(--header-total-height)), 860px)',
        backgroundColor: 'var(--color-teal-dark)',
        color: 'var(--color-ivory)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(214, 179, 106, 0.25)',
      }}
    >
      {/* 1. Full-bleed Craftwork Slideshow Layer */}
      {HERO_SLIDES.map((slide, index) => {
        const isCurrent = index === activeSlide;
        return (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            aria-hidden={!isCurrent}
            className={`hero-bg-image ${isCurrent ? 'hero-slide-active' : 'hero-slide-inactive'}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        );
      })}

      {/* 2. Balanced Editorial Teal Gradient Overlay */}
      <div className="hero-gradient-overlay" aria-hidden="true" />
      <div className="hero-vignette-overlay" aria-hidden="true" />

      {/* 3. Hero Editorial Content */}
      <div className="hero-content-wrapper">
        <div className="hero-text-block">
          <div style={{ marginBottom: '14px' }}>
            <span className="hero-eyebrow">
              <Sparkles size={13} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
              <span>{currentSlide.eyebrow}</span>
            </span>
          </div>

          <h1 className="hero-headline">
            Handmade with
            <br />
            Creativity. Connected
            <br />
            <span className="hero-headline-accent">by Purpose.</span>
          </h1>

          <p className="hero-supporting-text">
            Discover handmade stone-bead jewellery and colourful craft creations, thoughtfully shaped by hand
            and brought to you through an inclusive creative initiative.
          </p>

          {/* Subtle Slide Caption + Trust Pillars */}
          <p className="hero-slide-caption" aria-live="polite">
            {currentSlide.caption}
          </p>

          <div className="hero-trust-row">
            <div className="hero-trust-item">
              <Heart size={17} style={{ color: 'var(--color-gold)', flexShrink: 0 }} strokeWidth={1.8} aria-hidden="true" />
              <div className="hero-trust-text">
                <strong>Handmade</strong>
                <span>Craft Creations</span>
              </div>
            </div>

            <div className="hero-trust-separator" aria-hidden="true" />

            <div className="hero-trust-item">
              <Users size={17} style={{ color: 'var(--color-gold)', flexShrink: 0 }} strokeWidth={1.8} aria-hidden="true" />
              <div className="hero-trust-text">
                <strong>Purpose-Driven</strong>
                <span>Inclusive Initiative</span>
              </div>
            </div>

            <div className="hero-trust-separator" aria-hidden="true" />

            <div className="hero-trust-item">
              <Leaf size={17} style={{ color: 'var(--color-gold)', flexShrink: 0 }} strokeWidth={1.8} aria-hidden="true" />
              <div className="hero-trust-text">
                <strong>Supports</strong>
                <span>Craft Workshops</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Slideshow Manual & Pause Controls */}
      <div className="hero-slideshow-controls" role="group" aria-label="Hero slideshow controls">
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous craft slide"
          className="hero-control-btn"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="hero-dots-group" role="tablist" aria-label="Select hero slide">
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                onClick={() => setActiveSlide(idx)}
                className="hero-dot-btn"
                style={{
                  width: isSelected ? '26px' : '8px',
                  backgroundColor: isSelected ? 'var(--color-gold)' : 'rgba(248, 245, 239, 0.45)',
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next craft slide"
          className="hero-control-btn"
        >
          <ChevronRight size={16} />
        </button>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
          className="hero-control-btn"
          title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>

      {/* 5. Scroll Indicator */}
      <a
        href="#collections"
        className="hero-scroll-indicator"
        aria-label="Scroll down to explore collections"
      >
        <ChevronDown size={18} />
      </a>

      <style>{`
        .hero-bg-image {
          position: absolute;
          top: 0;
          bottom: 0;
          right: 0;
          width: 72%;
          min-width: 580px;
          height: 100%;
          object-fit: cover;
          object-position: 35% 42%;
          z-index: 1;
          pointer-events: none;
          transition: opacity 0.75s var(--ease-apple), transform 6s ease-out;
        }

        .hero-slide-active {
          opacity: 1;
          transform: scale(1.03);
        }

        .hero-slide-inactive {
          opacity: 0;
          transform: scale(1);
        }

        .hero-gradient-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            rgba(0, 52, 52, 0.98) 0%,
            rgba(0, 66, 66, 0.94) 29%,
            rgba(0, 86, 86, 0.80) 44%,
            rgba(0, 108, 108, 0.44) 62%,
            rgba(0, 128, 128, 0.12) 82%,
            rgba(0, 128, 128, 0.00) 100%
          );
        }

        .hero-vignette-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(
            180deg,
            rgba(0, 47, 47, 0.34) 0%,
            rgba(0, 47, 47, 0.00) 18%,
            rgba(0, 47, 47, 0.00) 76%,
            rgba(0, 47, 47, 0.32) 100%
          );
        }

        .hero-content-wrapper {
          position: relative;
          z-index: 3;
          max-width: var(--content-max-width);
          width: 100%;
          margin: 0 auto;
          padding: clamp(32px, 5vh, 64px) var(--content-padding-x) clamp(58px, 8vh, 84px);
          display: flex;
          align-items: center;
        }

        .hero-text-block {
          max-width: 530px;
          animation: heroFadeIn 0.65s var(--ease-apple) both;
        }

        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-eyebrow {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--color-gold-light);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          line-height: 1.3;
        }

        .hero-headline {
          font-family: var(--font-serif);
          font-size: clamp(34px, 4.4vw, 56px);
          line-height: 1.1;
          letter-spacing: -0.02em;
          font-weight: 500;
          color: #FFFFFF;
          margin-bottom: 18px;
          text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
        }

        .hero-headline-accent {
          color: var(--color-gold);
          font-style: italic;
          font-weight: 400;
          display: inline-block;
        }

        .hero-supporting-text {
          font-size: clamp(14.5px, 1.2vw, 16.5px);
          line-height: 1.72;
          color: rgba(248, 245, 239, 0.9);
          margin-bottom: 16px;
          max-width: 490px;
        }

        .hero-slide-caption {
          font-size: 12.5px;
          color: var(--color-gold-light);
          font-style: italic;
          margin-bottom: 24px;
          min-height: 20px;
        }

        .hero-trust-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: clamp(12px, 2.2vw, 26px);
          padding-top: 20px;
          border-top: 1px solid rgba(214, 179, 106, 0.28);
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
          color: #FFFFFF;
          display: block;
          font-weight: 700;
        }

        .hero-trust-text span {
          color: rgba(248, 245, 239, 0.78);
          display: block;
        }

        .hero-trust-separator {
          width: 1px;
          height: 22px;
          background-color: rgba(214, 179, 106, 0.28);
          flex-shrink: 0;
        }

        .hero-slideshow-controls {
          position: absolute;
          bottom: 20px;
          right: clamp(16px, 4vw, 56px);
          z-index: 4;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          border-radius: 9999px;
          background-color: rgba(0, 55, 55, 0.68);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(214, 179, 106, 0.38);
        }

        .hero-control-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--color-ivory);
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .hero-control-btn:hover {
          background-color: rgba(214, 179, 106, 0.22);
          color: var(--color-gold-light);
        }

        .hero-dots-group {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0 4px;
        }

        .hero-dot-btn {
          height: 8px;
          border-radius: 9999px;
          transition: width 0.25s var(--ease-apple), background-color 0.25s ease;
        }

        .hero-scroll-indicator {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(214, 179, 106, 0.45);
          background-color: rgba(0, 71, 71, 0.55);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gold);
          text-decoration: none;
          z-index: 3;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        .hero-scroll-indicator:hover {
          background-color: var(--color-teal-deep);
          color: #FFFFFF;
          transform: translateX(-50%) translateY(2px);
        }

        @media (max-width: 900px) {
          .hero-bg-image {
            width: 100%;
            min-width: unset;
            object-position: 50% 35%;
          }

          .hero-gradient-overlay {
            background: linear-gradient(
              180deg,
              rgba(0, 52, 52, 0.94) 0%,
              rgba(0, 68, 68, 0.85) 55%,
              rgba(0, 71, 71, 0.72) 100%
            );
          }

          .hero-vignette-overlay {
            display: none;
          }

          .hero-text-block {
            max-width: 100%;
          }

          .hero-scroll-indicator {
            display: none;
          }

          .hero-slideshow-controls {
            left: 50%;
            right: auto;
            transform: translateX(-50%);
            bottom: 14px;
          }
        }

        @media (max-width: 640px) {
          .hero-content-wrapper {
            padding: 36px 16px 68px;
          }

          .hero-trust-separator {
            display: none;
          }

          .hero-trust-row {
            gap: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-bg-image,
          .hero-text-block {
            animation: none !important;
            transition: opacity 0.2s ease !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
};
