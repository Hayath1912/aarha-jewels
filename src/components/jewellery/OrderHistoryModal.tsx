import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { getOrderStatusBadgeStyle } from './CustomerAccountView';
import {
  X,
  Package,
  Lock,
  ChevronDown,
  ChevronUp,
  Upload,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const OrderHistoryModal: React.FC = () => {
  const {
    isOrderHistoryOpen,
    setIsOrderHistoryOpen,
    currentCustomer,
    customerOrders,
    openAuthModal,
    setActiveConfirmedOrder,
    openWhatsAppModal,
    navigateTo,
  } = useAarhaJewels();

  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(modalRef, isOrderHistoryOpen);

  // Hooks MUST stay unconditionally before early returns
  const sortedOrders = useMemo(
    () =>
      [...customerOrders].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [customerOrders]
  );

  useEffect(() => {
    if (!isOrderHistoryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOrderHistoryOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOrderHistoryOpen, setIsOrderHistoryOpen]);

  if (!isOrderHistoryOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-history-heading"
      className="modal-overlay"
      style={{ padding: '1rem' }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsOrderHistoryOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '720px',
          width: '100%',
          maxHeight: '90vh',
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
            padding: '1.35rem 1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-light)',
                marginBottom: '0.2rem',
              }}
            >
              Order Tracking & Verification
            </p>
            <h2
              id="order-history-heading"
              className="font-serif"
              style={{ fontSize: '1.55rem', color: 'var(--color-white)', lineHeight: 1.2 }}
            >
              My Orders
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOrderHistoryOpen(false)}
            aria-label="Close order history"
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
        <div style={{ padding: '1.5rem 1.75rem', overflowY: 'auto', flex: 1 }}>
          {!currentCustomer ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-teal-tint)',
                  color: 'var(--color-teal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                }}
              >
                <Lock size={22} />
              </div>
              <h3 className="font-serif" style={{ fontSize: '1.4rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                Sign In Required
              </h3>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--color-charcoal-light)', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
                For your privacy, order history and payment details are visible only when you sign
                in to your customer account.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setIsOrderHistoryOpen(false);
                    openAuthModal('signin');
                  }}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setIsOrderHistoryOpen(false);
                    openAuthModal('register');
                  }}
                >
                  Create Account
                </button>
              </div>
            </div>
          ) : sortedOrders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <Package size={32} style={{ color: 'var(--color-teal)', margin: '0 auto 0.85rem', opacity: 0.7 }} />
              <h3 className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                No Orders Found
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-charcoal-light)', marginBottom: '1.35rem' }}>
                Orders placed under <strong>{currentCustomer.email}</strong> will appear here with
                payment status and delivery updates.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setIsOrderHistoryOpen(false);
                  navigateTo({ view: 'shop' });
                }}
              >
                Explore Creations
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
                  Showing {sortedOrders.length} order{sortedOrders.length !== 1 ? 's' : ''} for{' '}
                  <strong>{currentCustomer.email}</strong>
                </p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setIsOrderHistoryOpen(false);
                    navigateTo({ view: 'account' });
                  }}
                  style={{ padding: '0.45rem 0.8rem', fontSize: '0.75rem', minHeight: '36px' }}
                >
                  <ExternalLink size={14} />
                  <span>Full Account Portal</span>
                </button>
              </div>

              {sortedOrders.map((order) => {
                const isExpanded = expandedOrderId === order.id;
                const needsPaymentAction =
                  (order.status === 'Pending Payment' || order.status === 'Payment Failed') &&
                  order.paymentStatus !== 'Verified';

                return (
                  <div
                    key={order.id}
                    style={{
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        padding: '1rem 1.15rem',
                        backgroundColor: 'var(--color-ivory)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                          <span className="tabular-nums" style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-charcoal)' }}>
                            {order.orderNumber}
                          </span>
                          <span
                            style={{
                              ...getOrderStatusBadgeStyle(order.status),
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              padding: '0.18rem 0.55rem',
                              borderRadius: '9999px',
                              textTransform: 'uppercase',
                            }}
                          >
                            {order.status}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--color-muted)', marginTop: '0.25rem' }}>
                          {new Date(order.createdAt).toLocaleDateString('en-IN')} ·{' '}
                          <span className="tabular-nums">{formatINR(order.grandTotal)}</span> · Payment:{' '}
                          <strong>{order.paymentStatus}</strong>
                        </p>
                      </div>

                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {needsPaymentAction && (
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={() => {
                              setIsOrderHistoryOpen(false);
                              setActiveConfirmedOrder(order);
                            }}
                            style={{ padding: '0.45rem 0.85rem', fontSize: '0.75rem', minHeight: '36px' }}
                          >
                            <Upload size={13} />
                            <span>
                              {order.paymentStatus === 'Verification Pending'
                                ? 'View Proof'
                                : 'Submit Payment'}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                          style={{ padding: '0.45rem 0.75rem', fontSize: '0.75rem', minHeight: '36px' }}
                        >
                          <span>{isExpanded ? 'Less' : 'Details'}</span>
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div style={{ padding: '1rem 1.15rem', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-white)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '0.9rem' }}>
                          {order.items.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', gap: '0.75rem' }}>
                              <span>
                                {item.productName} × {item.quantity}
                                {item.selectedSize ? ` (${item.selectedSize})` : ''}
                              </span>
                              <span className="tabular-nums" style={{ fontWeight: 600 }}>
                                {formatINR(item.price * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--color-charcoal-light)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                          <strong>Ship to:</strong> {order.shippingAddress.fullName}, {order.shippingAddress.addressLine1},{' '}
                          {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => {
                              setIsOrderHistoryOpen(false);
                              setActiveConfirmedOrder(order);
                            }}
                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', minHeight: '36px' }}
                          >
                            Payment Instructions
                          </button>
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => {
                              setIsOrderHistoryOpen(false);
                              openWhatsAppModal({
                                type: 'order',
                                title: `Order ${order.orderNumber}`,
                                ref: order.orderNumber,
                              });
                            }}
                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', minHeight: '36px' }}
                          >
                            <MessageCircle size={13} />
                            <span>Support</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
