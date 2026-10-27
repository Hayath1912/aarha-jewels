import React, { useState } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { EDITORIAL_GIFT_CARDS } from '../../data/aarhaJewelsData';
import { X, Gift, Sparkles, Send, ShieldCheck, Mail } from 'lucide-react';

export const GiftCardModal: React.FC = () => {
  const { isGiftCardModalOpen, setIsGiftCardModalOpen, addToast } = useAarhaJewels();
  const [selectedAmount, setSelectedAmount] = useState<number>(25000);
  const [format, setFormat] = useState<'physical' | 'digital'>('physical');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');

  if (!isGiftCardModalOpen) return null;

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    addToast(
      'Gift Card Inquiry Noted',
      `Demonstration preview for ₹${selectedAmount.toLocaleString('en-IN')}. Our initiative team will assist with official issuance upon launch.`,
      'info'
    );
    setIsGiftCardModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="giftcard-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(31, 29, 29, 0.55)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={() => setIsGiftCardModalOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '560px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1001,
          overflow: 'hidden',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Gift size={18} style={{ color: 'var(--color-burgundy-dark)' }} />
            <h2
              id="giftcard-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '20px',
                color: 'var(--color-burgundy-dark)',
                fontWeight: 600,
                margin: 0,
              }}
            >
              Aarha Jewels Gift Voucher
            </h2>
          </div>
          <button
            onClick={() => setIsGiftCardModalOpen(false)}
            aria-label="Close gift card dialog"
            style={{
              padding: '6px',
              borderRadius: '50%',
              color: 'var(--color-charcoal-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmitInquiry}
          style={{
            padding: '24px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Phase 2 Deferred Notice */}
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid rgba(197, 168, 128, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11px',
              color: 'var(--color-burgundy-dark)',
            }}
          >
            <Sparkles size={14} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
            <span>
              <strong>Phase 2 Feature:</strong> Gift cards are currently in demonstration preview. Commercial issuance activates in Phase 2.
            </span>
          </div>

          {/* Format Selection */}
          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Presentation Packaging
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              <div
                onClick={() => setFormat('physical')}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: format === 'physical' ? '1px solid var(--color-burgundy)' : '1px solid var(--color-border)',
                  backgroundColor: format === 'physical' ? 'var(--color-beige)' : 'var(--color-ivory)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Sparkles size={14} style={{ color: 'var(--color-gold-dark)' }} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-burgundy-dark)' }}>Keepsake Box</span>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.4 }}>
                  Handmade presentation case with handwritten note.
                </p>
              </div>

              <div
                onClick={() => setFormat('digital')}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: format === 'digital' ? '1px solid var(--color-burgundy)' : '1px solid var(--color-border)',
                  backgroundColor: format === 'digital' ? 'var(--color-beige)' : 'var(--color-ivory)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Mail size={14} style={{ color: 'var(--color-gold-dark)' }} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-burgundy-dark)' }}>Digital E-Card</span>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.4 }}>
                  Delivered digitally via email.
                </p>
              </div>
            </div>
          </div>

          {/* Amount Pills */}
          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Select Denomination (INR)
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
              {EDITORIAL_GIFT_CARDS.denominations.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setSelectedAmount(amount)}
                  style={{
                    padding: '8px 4px',
                    fontSize: '11px',
                    textAlign: 'center',
                    borderRadius: '6px',
                    border: selectedAmount === amount ? '1px solid var(--color-burgundy)' : '1px solid var(--color-border)',
                    backgroundColor: selectedAmount === amount ? 'var(--color-burgundy)' : 'var(--color-ivory)',
                    color: selectedAmount === amount ? 'var(--color-ivory)' : 'var(--color-charcoal)',
                    fontWeight: selectedAmount === amount ? 700 : 500,
                  }}
                >
                  ₹{amount.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          {/* Recipient Details */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            <div>
              <label
                htmlFor="recipient-name"
                style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}
              >
                Recipient Name
              </label>
              <input
                id="recipient-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Priya Nair"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  fontSize: '13px',
                  borderRadius: '6px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                  outline: 'none',
                  color: 'var(--color-charcoal)',
                }}
              />
            </div>
            <div>
              <label
                htmlFor="recipient-email"
                style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}
              >
                Recipient Email
              </label>
              <input
                id="recipient-email"
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="priya@example.com"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  fontSize: '13px',
                  borderRadius: '6px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                  outline: 'none',
                  color: 'var(--color-charcoal)',
                }}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="gift-message"
              style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}
            >
              Personal Dedication (Optional)
            </label>
            <textarea
              id="gift-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="A heartfelt personal note..."
              style={{
                width: '100%',
                padding: '8px 12px',
                fontSize: '13px',
                borderRadius: '6px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
                outline: 'none',
                color: 'var(--color-charcoal)',
                resize: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          {/* Demonstration Disclaimer */}
          <div
            style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '11px',
              color: 'var(--color-charcoal-muted)',
              lineHeight: 1.5,
            }}
          >
            <ShieldCheck size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
            <span>
              <strong>Demonstration Preview:</strong> Live gift voucher fulfillment activates when the payment gateway is connected. Submitting here simulates the gift inquiry.
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary"
            style={{ padding: '14px', width: '100%', justifyContent: 'center' }}
          >
            <Send size={14} />
            <span>Request Gift Voucher (₹{selectedAmount.toLocaleString('en-IN')})</span>
          </button>
        </form>
      </div>
    </div>
  );
};
