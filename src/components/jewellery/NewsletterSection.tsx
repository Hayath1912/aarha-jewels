import React, { useState } from 'react';
import { Mail, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setNotice('Please enter a valid email address.');
      return;
    }

    setNotice(
      'Demonstration Preview: Official newsletters will activate upon launch. No personal email was recorded.'
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="newsletter-heading"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 24px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        {/* Subtle decorative insignia */}
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-beige)',
            border: '1px solid var(--color-border-gold)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
            color: 'var(--color-burgundy-dark)',
          }}
        >
          <Mail size={18} style={{ color: 'var(--color-gold-dark)' }} />
        </div>

        <span className="section-eyebrow" style={{ display: 'block', marginBottom: '12px' }}>
          Stay Connected
        </span>

        <h2 id="newsletter-heading" className="section-heading" style={{ marginBottom: '16px' }}>
          Follow our creative journey & new handmade creations.
        </h2>

        <p
          style={{
            fontSize: '15px',
            lineHeight: 1.7,
            color: 'var(--color-charcoal-muted)',
            marginBottom: '36px',
          }}
        >
          Receive updates on new handmade stone pieces, workshop stories, community initiatives, and creative craft journeys directly in your inbox.
        </p>

        {/* Minimal Subscription Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: 'var(--color-ivory-pure)',
            border: '1px solid var(--color-border)',
            borderRadius: '9999px',
            padding: '4px 6px 4px 20px',
            boxShadow: 'var(--shadow-subtle)',
            maxWidth: '480px',
            margin: '0 auto',
            gap: '8px',
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address for initiative updates
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (notice) setNotice(null);
            }}
            placeholder="Enter your email address"
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: 'none',
              fontSize: '14px',
              color: 'var(--color-charcoal)',
              outline: 'none',
              padding: '8px 0',
            }}
            autoComplete="email"
          />
          <button
            type="submit"
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: '11px', whiteSpace: 'nowrap' }}
          >
            <span>Subscribe</span>
            <ArrowRight size={13} />
          </button>
        </form>

        {/* Status / Informational Message */}
        {notice && (
          <div
            role="status"
            className="animate-fade-in"
            style={{
              marginTop: '20px',
              padding: '14px 18px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border-focus)',
              borderRadius: '8px',
              fontSize: '12px',
              color: 'var(--color-burgundy-dark)',
              lineHeight: 1.6,
            }}
          >
            {notice}
          </div>
        )}

        {/* Reassurance points */}
        <div
          style={{
            marginTop: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            fontSize: '12px',
            color: 'var(--color-charcoal-subtle)',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={14} style={{ color: 'var(--color-gold-dark)' }} />
            Strict privacy guarantee
          </span>
          <span style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-border)' }} />
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={14} style={{ color: 'var(--color-gold-dark)' }} />
            Unsubscribe at any moment
          </span>
        </div>
      </div>
    </section>
  );
};
