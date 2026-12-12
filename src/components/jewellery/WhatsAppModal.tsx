import React, { useState, useEffect, useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { localWhatsAppSupport } from '../../services/backendAdapters';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { X, MessageCircle, Copy, Check, ExternalLink, AlertCircle } from 'lucide-react';

export const WhatsAppModal: React.FC = () => {
  const {
    isWhatsAppModalOpen,
    setIsWhatsAppModalOpen,
    whatsAppInquiryDetails,
    siteConfig,
    addToast,
  } = useAarhaJewels();

  const [inquiryType, setInquiryType] = useState<'craft' | 'sizing' | 'order' | 'general'>('general');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(dialogRef, isWhatsAppModalOpen);

  // Sync inquiryType whenever modal opens with new context details
  useEffect(() => {
    if (isWhatsAppModalOpen) {
      setInquiryType(whatsAppInquiryDetails.type || 'general');
      setCopied(false);
    }
  }, [isWhatsAppModalOpen, whatsAppInquiryDetails.type, whatsAppInquiryDetails.ref, whatsAppInquiryDetails.title]);

  if (!isWhatsAppModalOpen) return null;

  const { url: supportUrl, message: textParam } = localWhatsAppSupport.generateSupportLink({
    phoneDigits: siteConfig.whatsappDigits,
    inquiryType,
    orderNumber: whatsAppInquiryDetails.ref,
    productName: whatsAppInquiryDetails.title,
  });

  const handleCopy = () => {
    navigator.clipboard?.writeText(textParam);
    setCopied(true);
    addToast('Message Copied', 'Support enquiry text copied to clipboard.', 'success');
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleOpenWhatsApp = () => {
    if (!supportUrl) {
      handleCopy();
      addToast(
        'WhatsApp Number Pending',
        'Official WhatsApp Business digits are pending client confirmation. Your message has been copied—please use our Contact form below.',
        'info'
      );
      return;
    }
    window.open(supportUrl, '_blank', 'noopener,noreferrer');
    setIsWhatsAppModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      className="modal-overlay"
      style={{ zIndex: 1050 }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsWhatsAppModalOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{ maxWidth: '520px', padding: '26px' }}
      >
        <button
          type="button"
          onClick={() => setIsWhatsAppModalOpen(false)}
          aria-label="Close WhatsApp enquiry modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#15803d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}
            aria-hidden="true"
          >
            <MessageCircle size={20} />
          </div>
          <div>
            <span style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold-dark)', display: 'block' }}>
              Customer Support Desk
            </span>
            <h2
              id="whatsapp-modal-title"
              style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-teal-deep)', margin: 0, fontWeight: 600 }}
            >
              WhatsApp Enquiry Assistant
            </h2>
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--color-beige)',
            borderRadius: '10px',
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            fontSize: '12px',
            color: 'var(--color-charcoal-muted)',
            marginBottom: '18px',
            lineHeight: 1.5,
          }}
        >
          <AlertCircle size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <span>
            {supportUrl
              ? `Ready to message Aarha Jewels support (${siteConfig.supportPhone}).`
              : 'Official WhatsApp Business phone number is awaiting client confirmation. You can copy your prefilled message or configure the number in Admin Settings.'}
          </span>
        </div>

        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '8px' }}>
            Select Enquiry Topic
          </span>
          <div className="grid-2-col" style={{ gap: '8px' }}>
            {[
              { id: 'craft', label: 'Handmade Craft Enquiry' },
              { id: 'sizing', label: 'Dimensions & Materials' },
              { id: 'order', label: 'Order & Payment Help' },
              { id: 'general', label: 'General Question' },
            ].map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setInquiryType(topic.id as typeof inquiryType)}
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  textAlign: 'left',
                  border: '1px solid',
                  borderColor: inquiryType === topic.id ? 'var(--color-teal)' : 'var(--color-border)',
                  backgroundColor: inquiryType === topic.id ? 'var(--color-teal)' : 'var(--color-ivory)',
                  color: inquiryType === topic.id ? '#ffffff' : 'var(--color-charcoal)',
                }}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--color-charcoal-subtle)' }}>
              Prepared Message
            </span>
            <button
              type="button"
              onClick={handleCopy}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--color-teal)', fontWeight: 700 }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
          </div>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              fontSize: '13px',
              color: 'var(--color-charcoal)',
              fontStyle: 'italic',
              lineHeight: 1.5,
            }}
          >
            “{textParam}”
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => setIsWhatsAppModalOpen(false)} className="btn-secondary" style={{ flex: 1 }}>
            Close
          </button>
          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="btn-primary"
            style={{
              flex: 2,
              backgroundColor: supportUrl ? '#15803d' : 'var(--color-teal)',
              borderColor: supportUrl ? '#15803d' : 'var(--color-teal)',
            }}
          >
            <span>{supportUrl ? 'Launch WhatsApp' : 'Copy Message'}</span>
            {supportUrl ? <ExternalLink size={14} /> : <Copy size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};
