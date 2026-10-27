import React, { useState } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { mockWhatsAppConcierge } from '../../services/backendAdapters';
import { X, MessageCircle, Copy, Check, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';

export const WhatsAppModal: React.FC = () => {
  const { isWhatsAppModalOpen, setIsWhatsAppModalOpen, whatsAppInquiryDetails, addToast } = useAarhaJewels();
  const [inquiryType, setInquiryType] = useState<'bespoke' | 'sizing' | 'order' | 'general'>(
    whatsAppInquiryDetails.type || 'general'
  );
  const [copied, setCopied] = useState(false);

  if (!isWhatsAppModalOpen) return null;

  const inquiryUrl = mockWhatsAppConcierge.generateConciergeLink({
    inquiryType,
    orderNumber: whatsAppInquiryDetails.ref,
    productName: whatsAppInquiryDetails.title,
  });

  // Extract decoded message
  const urlObj = new URL(inquiryUrl);
  const textParam = urlObj.searchParams.get('text') || '';

  const handleCopy = () => {
    navigator.clipboard.writeText(textParam);
    setCopied(true);
    addToast('Message Copied', 'Concierge inquiry message copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2400);
  };

  const handleOpenWhatsApp = () => {
    window.open(inquiryUrl, '_blank', 'noopener,noreferrer');
    setIsWhatsAppModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1050,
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
          backgroundColor: 'rgba(31, 29, 29, 0.65)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={() => setIsWhatsAppModalOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '520px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1051,
          padding: '28px',
          overflow: 'hidden',
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsWhatsAppModalOpen(false)}
          aria-label="Close concierge contact modal"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-beige)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-charcoal-muted)',
          }}
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#25D366',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(37, 211, 102, 0.25)',
            }}
          >
            <MessageCircle size={22} />
          </div>
          <div>
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-dark)',
                display: 'block',
              }}
            >
              Direct Initiative Desk
            </span>
            <h3
              id="whatsapp-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--color-burgundy-dark)',
                margin: 0,
                fontWeight: 600,
              }}
            >
              Connect on WhatsApp
            </h3>
          </div>
        </div>

        {/* Client Discretion Note */}
        <div
          style={{
            backgroundColor: 'var(--color-beige)',
            borderRadius: '10px',
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            fontSize: '11px',
            color: 'var(--color-charcoal-muted)',
            marginBottom: '20px',
            lineHeight: 1.5,
          }}
        >
          <AlertCircle size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
          <span>
            <strong>Demonstration Notice:</strong> The WhatsApp initiative contact number (+91 98470 12345)
            awaits client formal telecom activation. Click below to initiate a pre-filled inquiry or copy the message.
          </span>
        </div>

        {/* Topic Selector */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '8px' }}>
            Select Inquiry Intent:
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {[
              { id: 'bespoke', label: 'Handmade Craft Inquiry' },
              { id: 'sizing', label: 'Sizing & Craft Details' },
              { id: 'order', label: 'Order Assistance' },
              { id: 'general', label: 'General Initiative Inquiry' },
            ].map((topic) => (
              <button
                key={topic.id}
                onClick={() => setInquiryType(topic.id as any)}
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  fontSize: '11px',
                  fontWeight: 600,
                  textAlign: 'left',
                  border: '1px solid',
                  borderColor: inquiryType === topic.id ? 'var(--color-burgundy)' : 'var(--color-border)',
                  backgroundColor: inquiryType === topic.id ? 'var(--color-burgundy)' : 'var(--color-ivory)',
                  color: inquiryType === topic.id ? 'var(--color-ivory)' : 'var(--color-charcoal)',
                  transition: 'all 0.15s ease',
                }}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>

        {/* Message Preview Box */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-charcoal-subtle)' }}>
              Prefilled Inquiry Message:
            </span>
            <button
              onClick={handleCopy}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                color: 'var(--color-burgundy)',
                fontWeight: 600,
              }}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              fontSize: '12px',
              color: 'var(--color-charcoal)',
              fontStyle: 'italic',
              lineHeight: 1.5,
              wordBreak: 'break-word',
            }}
          >
            "{textParam}"
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setIsWhatsAppModalOpen(false)}
            className="btn-secondary"
            style={{ flex: 1, padding: '12px', justifyContent: 'center' }}
          >
            Close
          </button>
          <button
            onClick={handleOpenWhatsApp}
            style={{
              flex: 2,
              padding: '12px',
              borderRadius: '9999px',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              border: 'none',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)',
            }}
          >
            <span>Launch WhatsApp Web / App</span>
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
