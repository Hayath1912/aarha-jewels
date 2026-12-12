import React, { useState, useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { EDITORIAL_GIFT_CARDS } from '../../data/aarhaJewelsData';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { X, Gift, Sparkles, Send, ShieldCheck, Mail } from 'lucide-react';

export const GiftCardModal: React.FC = () => {
  const { isGiftCardModalOpen, setIsGiftCardModalOpen, submitEnquiry } = useAarhaJewels();
  const [selectedAmount, setSelectedAmount] = useState<number>(EDITORIAL_GIFT_CARDS.denominations[0]);
  const [format, setFormat] = useState<'physical' | 'digital'>('physical');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(dialogRef, isGiftCardModalOpen);

  if (!isGiftCardModalOpen) return null;

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({
      name: recipientName.trim() || 'Gift Voucher Enquiry',
      email: recipientEmail.trim() || 'not-provided@example.com',
      topic: `Phase 2 Gift Voucher Enquiry (₹${selectedAmount.toLocaleString('en-IN')} - ${format})`,
      message: message.trim() || `Interested in a ${format} gift voucher for ₹${selectedAmount.toLocaleString('en-IN')}.`,
    });
    setIsGiftCardModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="giftcard-modal-title"
      className="modal-overlay"
      style={{ zIndex: 1000 }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsGiftCardModalOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '540px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Gift size={18} style={{ color: 'var(--color-teal-deep)' }} aria-hidden="true" />
            <h2
              id="giftcard-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '20px',
                color: 'var(--color-teal-deep)',
                fontWeight: 600,
                margin: 0,
              }}
            >
              Gift Voucher Enquiry (Phase 2)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsGiftCardModalOpen(false)}
            aria-label="Close gift voucher dialog"
            style={{ padding: '6px', borderRadius: '50%', color: 'var(--color-charcoal-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmitInquiry}
          style={{
            padding: '22px 24px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border-gold)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              color: 'var(--color-teal-deep)',
            }}
          >
            <Sparkles size={14} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
            <span>
              <strong>Phase 2 Feature:</strong> Gift voucher purchases are not active in Phase 1. You may record an early enquiry below.
            </span>
          </div>

          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Presentation Option
            </span>
            <div className="grid-2-col" style={{ gap: '10px' }}>
              <button
                type="button"
                onClick={() => setFormat('physical')}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: format === 'physical' ? '1.5px solid var(--color-teal)' : '1px solid var(--color-border)',
                  backgroundColor: format === 'physical' ? 'var(--color-beige)' : 'var(--color-ivory)',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Sparkles size={14} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-teal-deep)' }}>Keepsake Card</span>
                </div>
                <p style={{ fontSize: '11.5px', color: 'var(--color-charcoal-muted)', margin: 0 }}>
                  Handmade presentation sleeve with handwritten note.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFormat('digital')}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: format === 'digital' ? '1.5px solid var(--color-teal)' : '1px solid var(--color-border)',
                  backgroundColor: format === 'digital' ? 'var(--color-beige)' : 'var(--color-ivory)',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Mail size={14} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-teal-deep)' }}>Digital Voucher</span>
                </div>
                <p style={{ fontSize: '11.5px', color: 'var(--color-charcoal-muted)', margin: 0 }}>
                  Delivered via email upon Phase 2 launch.
                </p>
              </button>
            </div>
          </div>

          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Sample Denomination (INR)
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))', gap: '8px' }}>
              {EDITORIAL_GIFT_CARDS.denominations.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setSelectedAmount(amount)}
                  className="tabular-nums"
                  style={{
                    padding: '9px 6px',
                    fontSize: '12px',
                    borderRadius: '8px',
                    border: selectedAmount === amount ? '1px solid var(--color-teal)' : '1px solid var(--color-border)',
                    backgroundColor: selectedAmount === amount ? 'var(--color-teal)' : 'var(--color-ivory)',
                    color: selectedAmount === amount ? 'var(--color-ivory-pure)' : 'var(--color-charcoal)',
                    fontWeight: selectedAmount === amount ? 700 : 600,
                  }}
                >
                  ₹{amount.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2-col" style={{ gap: '12px' }}>
            <div>
              <label
                htmlFor="gift-recipient-name"
                style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}
              >
                Your / Recipient Name
              </label>
              <input
                id="gift-recipient-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Full name"
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  fontSize: '14px',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                }}
              />
            </div>
            <div>
              <label
                htmlFor="gift-recipient-email"
                style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}
              >
                Contact Email
              </label>
              <input
                id="gift-recipient-email"
                type="email"
                required
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  fontSize: '14px',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                }}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="gift-message"
              style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}
            >
              Notes (Optional)
            </label>
            <textarea
              id="gift-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Occasion or note..."
              style={{
                width: '100%',
                padding: '9px 12px',
                fontSize: '14px',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                resize: 'vertical',
              }}
            />
          </div>

          <div
            style={{
              padding: '10px 12px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
              fontSize: '11.5px',
              color: 'var(--color-charcoal-muted)',
            }}
          >
            <ShieldCheck size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              Submitting saves your enquiry in our local enquiry log for team follow-up once gift vouchers launch.
            </span>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            <Send size={14} />
            <span>Submit Voucher Enquiry (₹{selectedAmount.toLocaleString('en-IN')})</span>
          </button>
        </form>
      </div>
    </div>
  );
};
