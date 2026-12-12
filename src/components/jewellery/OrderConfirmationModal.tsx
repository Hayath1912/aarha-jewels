import React, { useState, useEffect, useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { getOrderStatusBadgeStyle } from './CustomerAccountView';
import {
  X,
  QrCode,
  Copy,
  Check,
  ExternalLink,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageCircle,
  ArrowRight,
  FileText,
} from 'lucide-react';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const OrderConfirmationModal: React.FC = () => {
  const {
    activeConfirmedOrder,
    setActiveConfirmedOrder,
    submitPaymentProof,
    siteConfig,
    navigateTo,
    openWhatsAppModal,
    addToast,
  } = useAarhaJewels();

  const modalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(modalRef, Boolean(activeConfirmedOrder));

  const [referenceId, setReferenceId] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [proofDataUrl, setProofDataUrl] = useState<string | undefined>(undefined);
  const [proofFileName, setProofFileName] = useState<string | undefined>(undefined);
  const [copiedLink, setCopiedLink] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (activeConfirmedOrder) {
      setReferenceId(activeConfirmedOrder.paymentSubmission?.referenceId || '');
      setCustomerNotes(activeConfirmedOrder.paymentSubmission?.customerNotes || '');
      setProofDataUrl(activeConfirmedOrder.paymentSubmission?.proofDataUrl);
      setProofFileName(activeConfirmedOrder.paymentSubmission?.proofFileName);
      setErrorMsg(null);
      setCopiedLink(false);
    }
  }, [activeConfirmedOrder]);

  useEffect(() => {
    if (!activeConfirmedOrder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveConfirmedOrder(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeConfirmedOrder, setActiveConfirmedOrder]);

  if (!activeConfirmedOrder) return null;

  const handleCopyLink = async () => {
    if (!siteConfig.paymentLinkUrl) return;
    try {
      await navigator.clipboard.writeText(siteConfig.paymentLinkUrl);
      setCopiedLink(true);
      addToast('Copied', 'Payment link copied to your clipboard.', 'info');
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      addToast('Copy Failed', 'Please select and copy the payment link manually.', 'warning');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMsg('Please upload a PNG, JPG, WebP image, or PDF receipt.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg('Payment proof file must be smaller than 2 MB.');
      return;
    }

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      setProofDataUrl(typeof reader.result === 'string' ? reader.result : undefined);
      setProofFileName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!referenceId.trim()) {
      setErrorMsg('Please enter your UPI / bank transaction reference number (UTR).');
      return;
    }
    setErrorMsg(null);

    const res = submitPaymentProof(activeConfirmedOrder.id, {
      referenceId: referenceId.trim(),
      proofDataUrl,
      proofFileName,
      submittedAt: new Date().toISOString(),
      customerNotes: customerNotes.trim() || undefined,
    });

    if (!res.success && res.error) {
      setErrorMsg(res.error);
    }
  };

  const isVerified = activeConfirmedOrder.paymentStatus === 'Verified';
  const isVerificationPending = activeConfirmedOrder.paymentStatus === 'Verification Pending';
  const isPaymentFailed = activeConfirmedOrder.paymentStatus === 'Failed';

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.7rem 0.85rem',
    backgroundColor: 'var(--color-ivory)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-charcoal)',
    fontSize: '0.9375rem',
    minHeight: '44px',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirmation-heading"
      className="modal-overlay"
      style={{ padding: '1rem' }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setActiveConfirmedOrder(null)}
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '760px',
          width: '100%',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--color-white)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border-gold)',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: 'var(--color-teal)',
            color: 'var(--color-white)',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div>
            <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-gold-light)' }}>
              Order Recorded · Manual Payment Verification
            </p>
            <h2 id="order-confirmation-heading" className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--color-white)', lineHeight: 1.2 }}>
              Order <span className="tabular-nums">{activeConfirmedOrder.orderNumber}</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveConfirmedOrder(null)}
            aria-label="Close payment window"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.22)',
              color: 'var(--color-white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '1.5rem 1.75rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Status Summary Strip */}
          <div
            style={{
              padding: '1rem 1.15rem',
              backgroundColor: 'var(--color-ivory)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>Total Payable Amount</p>
              <p className="font-serif tabular-nums" style={{ fontSize: '1.65rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                {formatINR(activeConfirmedOrder.grandTotal)}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span
                style={{
                  ...getOrderStatusBadgeStyle(activeConfirmedOrder.status),
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.3rem 0.7rem',
                  borderRadius: '9999px',
                  textTransform: 'uppercase',
                }}
              >
                Order: {activeConfirmedOrder.status}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.3rem 0.7rem',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border-strong)',
                  color: 'var(--color-charcoal)',
                }}
              >
                Payment: {activeConfirmedOrder.paymentStatus}
              </span>
            </div>
          </div>

          {isVerified ? (
            <div
              style={{
                padding: '1.25rem',
                backgroundColor: 'rgba(29, 107, 74, 0.08)',
                border: '1px solid rgba(29, 107, 74, 0.3)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.8rem',
              }}
            >
              <CheckCircle2 size={22} style={{ color: '#145339', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#145339' }}>
                  Payment Verified by Team
                </h3>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--color-charcoal)', marginTop: '0.25rem' }}>
                  Your payment reference{' '}
                  <strong className="tabular-nums">
                    {activeConfirmedOrder.paymentSubmission?.referenceId || 'Verified'}
                  </strong>{' '}
                  has been verified
                  {activeConfirmedOrder.paymentVerification?.verifiedAt
                    ? ` on ${new Date(activeConfirmedOrder.paymentVerification.verifiedAt).toLocaleString('en-IN')}`
                    : ''}
                  . You can follow dispatch updates in your customer account.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid-2-col" style={{ gap: '1.25rem' }}>
              {/* Left: Configured QR & Payment Link */}
              <div
                style={{
                  border: '1px solid var(--color-border-gold)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-ivory)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-teal-dark)' }}>
                  <QrCode size={18} />
                  <h3 style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Step 1: Complete External Payment
                  </h3>
                </div>

                {siteConfig.paymentConfigured && (siteConfig.paymentQrImageUrl || siteConfig.paymentLinkUrl) ? (
                  <>
                    <p style={{ fontSize: '0.825rem', lineHeight: 1.55, color: 'var(--color-charcoal-light)' }}>
                      {siteConfig.paymentInstructions}
                    </p>
                    <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                      Account / Merchant: {siteConfig.paymentAccountLabel}
                    </p>

                    {siteConfig.paymentQrImageUrl && (
                      <div style={{ backgroundColor: 'var(--color-white)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                        <img
                          src={siteConfig.paymentQrImageUrl}
                          alt="Aarha Jewels official payment QR code"
                          style={{ maxWidth: '180px', maxHeight: '180px', margin: '0 auto', objectFit: 'contain' }}
                        />
                      </div>
                    )}

                    {siteConfig.paymentLinkUrl && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ padding: '0.55rem 0.7rem', backgroundColor: 'var(--color-white)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', wordBreak: 'break-all', color: 'var(--color-charcoal-light)' }}>
                          {siteConfig.paymentLinkUrl}
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <button type="button" className="btn-secondary" onClick={handleCopyLink} style={{ padding: '0.45rem 0.75rem', fontSize: '0.75rem', minHeight: '38px' }}>
                            {copiedLink ? <Check size={14} /> : <Copy size={14} />}
                            <span>{copiedLink ? 'Copied Link' : 'Copy Link'}</span>
                          </button>
                          <a
                            href={siteConfig.paymentLinkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            style={{ padding: '0.45rem 0.75rem', fontSize: '0.75rem', minHeight: '38px' }}
                          >
                            <ExternalLink size={14} />
                            <span>Open Payment Link</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div
                    style={{
                      backgroundColor: 'var(--color-white)',
                      border: '1px dashed var(--color-border-gold)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '1.15rem',
                    }}
                  >
                    <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.4rem' }}>
                      [Official Payment Details Pending Client Confirmation]
                    </p>
                    <p style={{ fontSize: '0.825rem', lineHeight: 1.55, color: 'var(--color-charcoal-light)' }}>
                      No unverified or placeholder QR code is displayed. Your order is safely
                      saved under <strong>Pending Payment</strong>. Once the client uploads their
                      official payment QR code and payment link in the Admin Settings panel, it
                      appears here automatically.
                    </p>
                  </div>
                )}
              </div>

              {/* Right: Submit Payment Proof */}
              <div
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-teal-dark)' }}>
                  <Upload size={18} />
                  <h3 style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Step 2: Submit Payment Proof
                  </h3>
                </div>

                {isPaymentFailed && activeConfirmedOrder.paymentVerification?.reason && (
                  <div
                    role="alert"
                    style={{
                      padding: '0.75rem 0.9rem',
                      backgroundColor: 'rgba(158, 42, 43, 0.08)',
                      border: '1px solid rgba(158, 42, 43, 0.3)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#7F1D1D',
                      fontSize: '0.8rem',
                      lineHeight: 1.45,
                    }}
                  >
                    <strong>Previous Verification Issue:</strong>{' '}
                    {activeConfirmedOrder.paymentVerification.reason}. Please check your reference
                    and resubmit below.
                  </div>
                )}

                {isVerificationPending && activeConfirmedOrder.paymentSubmission && (
                  <div
                    style={{
                      padding: '0.85rem',
                      backgroundColor: 'rgba(0, 128, 128, 0.07)',
                      border: '1px solid rgba(0, 128, 128, 0.25)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.8125rem',
                      color: 'var(--color-teal-dark)',
                      display: 'flex',
                      gap: '0.55rem',
                      alignItems: 'flex-start',
                    }}
                  >
                    <Clock size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong>Reference Submitted — Pending Admin Review</strong>
                      <p style={{ marginTop: '0.2rem', color: 'var(--color-charcoal-light)' }}>
                        Submitted Ref: <span className="tabular-nums">{activeConfirmedOrder.paymentSubmission.referenceId}</span>.
                        You can update details below if needed while verification is pending.
                      </p>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.7rem 0.85rem',
                      backgroundColor: 'rgba(158, 42, 43, 0.08)',
                      border: '1px solid rgba(158, 42, 43, 0.3)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#7F1D1D',
                      fontSize: '0.8rem',
                    }}
                  >
                    <AlertCircle size={15} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitProof} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <label
                      htmlFor="pay-utr-input"
                      style={{ display: 'block', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-charcoal-light)', marginBottom: '0.35rem' }}
                    >
                      UPI / Transaction Reference (UTR) *
                    </label>
                    <input
                      id="pay-utr-input"
                      type="text"
                      required
                      value={referenceId}
                      onChange={(e) => setReferenceId(e.target.value)}
                      placeholder="e.g. 429812345678"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pay-proof-upload"
                      style={{ display: 'block', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-charcoal-light)', marginBottom: '0.35rem' }}
                    >
                      Upload Receipt / Screenshot (Optional, PNG/JPG/WebP/PDF &lt; 2 MB)
                    </label>
                    <input
                      id="pay-proof-upload"
                      type="file"
                      accept="image/png,image/jpeg,image/webp,application/pdf"
                      onChange={handleFileUpload}
                      style={{ fontSize: '0.8125rem', width: '100%' }}
                    />
                    {proofFileName && (
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-teal-dark)', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <FileText size={13} /> Attached: {proofFileName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pay-notes-input"
                      style={{ display: 'block', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-charcoal-light)', marginBottom: '0.35rem' }}
                    >
                      Notes for Verification Team (Optional)
                    </label>
                    <input
                      id="pay-notes-input"
                      type="text"
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      placeholder="Account name used or payment app"
                      style={inputStyle}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                    <CheckCircle2 size={16} />
                    <span>
                      {isVerificationPending ? 'Update Payment Reference' : 'Submit Payment Confirmation'}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Footer Navigation Actions */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const orderNum = activeConfirmedOrder.orderNumber;
                setActiveConfirmedOrder(null);
                openWhatsAppModal({ type: 'order', title: `Order ${orderNum}`, ref: orderNum });
              }}
            >
              <MessageCircle size={15} />
              <span>Need Help with This Order?</span>
            </button>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setActiveConfirmedOrder(null);
                navigateTo({ view: 'account' });
              }}
            >
              <span>View in My Account</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
