import React, { useState } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Mail, Send, MessageCircle, MapPin, Phone, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const { submitEnquiry, openWhatsAppModal, siteConfig, addToast } = useAarhaJewels();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Craft & Product Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterNote, setNewsletterNote] = useState<string | null>(null);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const created = submitEnquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || undefined,
      topic: formData.topic,
      message: formData.message.trim(),
    });
    setSubmittedRef(created.id);
    setFormData({ name: '', email: '', phone: '', topic: 'Craft & Product Enquiry', message: '' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterNote('Please enter a valid email address.');
      return;
    }
    submitEnquiry({
      name: 'Newsletter Updates Request',
      email: newsletterEmail.trim(),
      topic: 'Updates Subscription',
      message: `Requested initiative & new handmade creations updates for ${newsletterEmail.trim()}.`,
    });
    setNewsletterEmail('');
    setNewsletterNote('Recorded locally. Automated email updates activate once email services are connected.');
    addToast('Updates Request Saved', 'Recorded in enquiries log for launch notifications.', 'info');
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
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
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(28px, 4vw, 56px)',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Direct Info, WhatsApp & Updates */}
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '10px' }}>
              <Mail size={13} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
              Contact &amp; Enquiries
            </span>

            <h2 id="contact-heading" className="section-heading" style={{ marginBottom: '14px' }}>
              Connect with the Aarha Jewels Team
            </h2>

            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--color-charcoal-muted)', marginBottom: '24px' }}>
              Have questions about a handmade stone-bead piece, dimensions, order verification, or workshop activities? Send us an enquiry directly or reach out via our support options.
            </p>

            <div
              style={{
                backgroundColor: 'var(--color-ivory-pure)',
                borderRadius: '14px',
                border: '1px solid var(--color-border)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                marginBottom: '24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '13.5px', color: 'var(--color-charcoal-muted)' }}>
                <MapPin size={16} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--color-teal-deep)', display: 'block', fontSize: '12px' }}>Workshop Address</strong>
                  <span>{siteConfig.businessAddress}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '13.5px', color: 'var(--color-charcoal-muted)' }}>
                <Mail size={16} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--color-teal-deep)', display: 'block', fontSize: '12px' }}>Support Email</strong>
                  <span>{siteConfig.supportEmail}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '13.5px', color: 'var(--color-charcoal-muted)' }}>
                <Phone size={16} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--color-teal-deep)', display: 'block', fontSize: '12px' }}>Phone / WhatsApp Desk</strong>
                  <span>{siteConfig.supportPhone}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openWhatsAppModal({ type: 'general' })}
                style={{
                  marginTop: '4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(21, 128, 61, 0.08)',
                  border: '1px solid rgba(21, 128, 61, 0.35)',
                  color: '#166534',
                  fontSize: '12px',
                  fontWeight: 700,
                  alignSelf: 'flex-start',
                }}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Open WhatsApp Enquiry Assistant</span>
              </button>
            </div>

            {/* Stay Updated Mini Form */}
            <div
              style={{
                backgroundColor: 'var(--color-ivory)',
                border: '1px solid var(--color-border)',
                borderRadius: '14px',
                padding: '18px 20px',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--color-teal-deep)', marginBottom: '6px' }}>
                Follow New Handmade Releases
              </h3>
              <p style={{ fontSize: '12.5px', color: 'var(--color-charcoal-muted)', marginBottom: '12px' }}>
                Leave your email to be notified when new craft batches and Phase 2 updates launch.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="newsletter-subscription-form" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <label htmlFor="newsletter-email" className="sr-only">Email address for updates</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterNote) setNewsletterNote(null);
                  }}
                  placeholder="Enter your email"
                  style={{
                    flex: 1,
                    padding: '10px 14px',
                    borderRadius: '9999px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory-pure)',
                    fontSize: '13.5px',
                    minWidth: 0,
                  }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '10px 18px', fontSize: '11px' }}>
                  <span>Notify Me</span>
                </button>
              </form>
              {newsletterNote && (
                <p role="status" style={{ fontSize: '12px', color: 'var(--color-teal-deep)', marginTop: '8px', marginBottom: 0 }}>
                  {newsletterNote}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Full Enquiry Form */}
          <div
            style={{
              backgroundColor: 'var(--color-ivory-pure)',
              borderRadius: '18px',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-card)',
              padding: 'clamp(22px, 4vw, 36px)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 600, color: 'var(--color-teal-deep)', marginBottom: '6px' }}>
              Send a Direct Message
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', marginBottom: '20px' }}>
              Enquiries are saved for our team and visible in the Admin Enquiries dashboard.
            </p>

            {submittedRef && (
              <div
                role="status"
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(0, 128, 128, 0.08)',
                  border: '1px solid var(--color-teal)',
                  color: 'var(--color-teal-deep)',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '18px',
                }}
              >
                <CheckCircle2 size={16} style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>Message received (Ref: <strong>{submittedRef}</strong>). Thank you for contacting Aarha Jewels.</span>
              </div>
            )}

            <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} noValidate>
              <div className="grid-2-col" style={{ gap: '12px' }}>
                <div>
                  <label htmlFor="enq-name" style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>
                    Your Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: `1px solid ${errors.name ? '#dc2626' : 'var(--color-border)'}`,
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '14px',
                    }}
                  />
                  {errors.name && <p style={{ fontSize: '11.5px', color: '#dc2626', marginTop: '4px' }}>{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="enq-email" style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>
                    Email Address *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: `1px solid ${errors.email ? '#dc2626' : 'var(--color-border)'}`,
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '14px',
                    }}
                  />
                  {errors.email && <p style={{ fontSize: '11.5px', color: '#dc2626', marginTop: '4px' }}>{errors.email}</p>}
                </div>
              </div>

              <div className="grid-2-col" style={{ gap: '12px' }}>
                <div>
                  <label htmlFor="enq-phone" style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>
                    Phone (Optional)
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 ..."
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '14px',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="enq-topic" style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>
                    Enquiry Topic
                  </label>
                  <select
                    id="enq-topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '14px',
                    }}
                  >
                    <option value="Craft & Product Enquiry">Craft &amp; Product Enquiry</option>
                    <option value="Order & Payment Verification">Order &amp; Payment Verification</option>
                    <option value="Shipping & Delivery">Shipping &amp; Delivery</option>
                    <option value="Grievance / Support">Grievance / Support</option>
                    <option value="General Initiative Question">General Initiative Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-message" style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>
                  Message *
                </label>
                <textarea
                  id="enq-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your question, order reference, or feedback..."
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.message ? '#dc2626' : 'var(--color-border)'}`,
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '14px',
                    resize: 'vertical',
                  }}
                />
                {errors.message && <p style={{ fontSize: '11.5px', color: '#dc2626', marginTop: '4px' }}>{errors.message}</p>}
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '4px' }}>
                <Send size={14} />
                <span>Send Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) {
          .newsletter-subscription-form {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .newsletter-subscription-form button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
