import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import {
  CheckCircle2,
  X,
  MessageCircle,
  Clock,
  ShieldCheck,
  Package,
  Truck,
  ExternalLink,
  User,
  ArrowRight,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

export const OrderConfirmationModal: React.FC = () => {
  const {
    activeConfirmedOrder,
    setActiveConfirmedOrder,
    setIsOrderHistoryOpen,
    openWhatsAppModal,
    currentCustomer,
    openAuthModal,
    expirePendingReservation,
    confirmPaymentVerification,
  } = useAarhaJewels();

  const [timeLeft, setTimeLeft] = useState<number>(0);

  // 15-minute countdown calculation
  useEffect(() => {
    if (!activeConfirmedOrder || !activeConfirmedOrder.reservationExpiresAt || activeConfirmedOrder.status !== 'Pending Payment') {
      setTimeLeft(0);
      return;
    }

    const currentOrd = activeConfirmedOrder;
    const updateRemaining = () => {
      const remaining = Math.max(0, Math.floor((new Date(currentOrd.reservationExpiresAt!).getTime() - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0 && currentOrd.status === 'Pending Payment') {
        expirePendingReservation(currentOrd.id);
      }
    };

    updateRemaining();
    const interval = setInterval(updateRemaining, 1000);
    return () => clearInterval(interval);
  }, [activeConfirmedOrder, expirePendingReservation]);

  if (!activeConfirmedOrder) return null;

  const order = activeConfirmedOrder;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  const handleWhatsAppInquiry = () => {
    openWhatsAppModal({
      type: 'order',
      title: order.items[0]?.productName,
      ref: order.orderNumber,
    });
  };

  const handleViewHistory = () => {
    setActiveConfirmedOrder(null);
    setIsOrderHistoryOpen(true);
  };

  const handleCreateAccount = () => {
    openAuthModal('register', {
      fullName: order.shippingAddress.fullName,
      email: order.shippingAddress.email,
      phone: order.shippingAddress.phone,
      pendingOrderId: order.id,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirmation-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1060,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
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
        onClick={() => setActiveConfirmedOrder(null)}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '680px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1061,
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px 28px',
            backgroundColor: 'var(--color-burgundy)',
            color: 'var(--color-ivory)',
            position: 'relative',
            textAlign: 'center',
          }}
        >
          <button
            onClick={() => setActiveConfirmedOrder(null)}
            aria-label="Close order confirmation"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              padding: '6px',
              borderRadius: '50%',
              color: 'var(--color-ivory)',
              opacity: 0.8,
            }}
          >
            <X size={18} />
          </button>

          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              backgroundColor: 'rgba(197, 168, 128, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
              color: 'var(--color-gold-light)',
            }}
          >
            <CheckCircle2 size={32} />
          </div>

          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              display: 'block',
              marginBottom: '4px',
            }}
          >
            Demonstration Order Booking Placed
          </span>
          <h2
            id="order-confirmation-title"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '26px',
              margin: 0,
              fontWeight: 500,
            }}
          >
            Order Reference: {order.orderNumber}
          </h2>
          <p style={{ fontSize: '13px', opacity: 0.85, margin: '6px 0 0' }}>
            Booked for {order.shippingAddress.fullName} on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* Demonstration Notice */}
          <div
            style={{
              backgroundColor: 'var(--color-beige)',
              border: '1px solid rgba(197, 168, 128, 0.4)',
              borderRadius: '12px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              fontSize: '12px',
              color: 'var(--color-charcoal-muted)',
              lineHeight: 1.5,
            }}
          >
            <ShieldCheck size={18} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ color: 'var(--color-burgundy-dark)' }}>Demonstration Confirmation Notice:</strong> This is a local simulation.
              No payment has been received and no live financial transaction has been executed. An order inquiry record has been saved locally with reference <strong>{order.orderNumber}</strong>.
            </div>
          </div>

          {/* 15-Minute Temporary Stock Reservation Status Banner */}
          <div
            style={{
              borderRadius: '12px',
              border: '1px solid',
              borderColor: order.status === 'Pending Payment' ? 'var(--color-gold)' : 'var(--color-border)',
              backgroundColor: order.status === 'Pending Payment' ? 'rgba(197, 168, 128, 0.08)' : 'var(--color-ivory)',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} style={{ color: 'var(--color-burgundy)' }} />
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                  {order.status === 'Pending Payment'
                    ? '15-Minute Temporary Stock Reservation Active'
                    : order.status === 'Reservation Expired'
                    ? 'Reservation Window Expired'
                    : 'Payment Verified — In Atelier Craft Preparation'}
                </span>
              </div>

              {order.status === 'Pending Payment' && (
                <div
                  style={{
                    backgroundColor: 'var(--color-burgundy)',
                    color: 'var(--color-gold-light)',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                  }}
                >
                  Hold Time: {formatTimer(timeLeft)}
                </div>
              )}
            </div>

            <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.5 }}>
              {order.status === 'Pending Payment'
                ? 'Your handcrafted pieces are temporarily locked in our atelier inventory for 15 minutes awaiting payment verification. If unpaid upon expiry, mock inventory is automatically restored to prevent overselling.'
                : order.status === 'Reservation Expired'
                ? 'The 15-minute temporary reservation window has expired without payment verification. The handcrafted units have been released back to the available inventory.'
                : 'Payment verification has completed in this local demonstration. The creations are marked for atelier craft processing.'}
            </p>

            {/* Simulation Controls for Client Demonstration / Testing */}
            {order.status === 'Pending Payment' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '4px' }}>
                <button
                  onClick={() => confirmPaymentVerification(order.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-burgundy)',
                    color: 'var(--color-ivory)',
                    fontSize: '11px',
                    fontWeight: 600,
                    border: 'none',
                  }}
                  title="Simulate successful payment verification"
                >
                  <CheckCircle2 size={13} style={{ color: 'var(--color-gold-light)' }} />
                  <span>Simulate Payment Verification</span>
                </button>

                <button
                  onClick={() => expirePendingReservation(order.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-beige)',
                    color: 'var(--color-burgundy-dark)',
                    border: '1px solid var(--color-border)',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                  title="Simulate expiration of 15-minute reservation"
                >
                  <RotateCcw size={13} />
                  <span>Simulate Reservation Expiry (Release Stock)</span>
                </button>
              </div>
            )}
          </div>

          {/* Post-Checkout Account Creation Callout (if Guest) */}
          {!currentCustomer ? (
            <div
              style={{
                backgroundColor: 'rgba(74, 21, 37, 0.04)',
                border: '1px solid var(--color-gold)',
                borderRadius: '12px',
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={18} style={{ color: 'var(--color-burgundy)' }} />
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', color: 'var(--color-burgundy-dark)', margin: 0 }}>
                  Create an Account to Track Your Order
                </h4>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.5 }}>
                Save this demonstration order (<strong>{order.orderNumber}</strong>) to your new patron account. You will be able to review past receipts, track atelier progress, and save your delivery details for future handcrafted stone creations.
              </p>
              <button
                onClick={handleCreateAccount}
                className="btn-primary"
                style={{ alignSelf: 'flex-start', padding: '8px 18px', fontSize: '11px' }}
              >
                <span>Save & Create Account</span>
                <ArrowRight size={13} />
              </button>
            </div>
          ) : (
            <div
              style={{
                fontSize: '12px',
                color: 'var(--color-charcoal-muted)',
                padding: '10px 14px',
                borderRadius: '8px',
                backgroundColor: 'var(--color-beige)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <CheckCircle2 size={15} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
              <span>
                Linked to your registered patron account: <strong>{currentCustomer.email}</strong>
              </span>
            </div>
          )}

          {/* Progress Timeline Simulation */}
          <div
            style={{
              backgroundColor: 'var(--color-ivory)',
              border: '1px solid var(--color-border)',
              borderRadius: '12px',
              padding: '18px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '14px',
              }}
            >
              Simulated Order Workflow
            </span>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', position: 'relative' }}>
              {[
                { title: 'Inquired', icon: Clock, active: true },
                { title: 'Payment / Craft', icon: Package, active: order.status !== 'Pending Payment' && order.status !== 'Reservation Expired' },
                { title: 'In Transit', icon: Truck, active: order.status === 'Dispatched (Armoured Transit)' || order.status === 'Delivered' },
                { title: 'Delivered', icon: CheckCircle2, active: order.status === 'Delivered' },
              ].map((step, idx) => (
                <div key={step.title} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      margin: '0 auto 6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: step.active ? 'var(--color-burgundy)' : 'var(--color-border)',
                      color: step.active ? 'var(--color-ivory)' : 'var(--color-charcoal-subtle)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <step.icon size={15} />
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: step.active ? 'var(--color-burgundy-dark)' : 'var(--color-charcoal-subtle)', display: 'block' }}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ordered Creations Breakdown */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '17px',
                color: 'var(--color-burgundy-dark)',
                margin: '0 0 10px',
              }}
            >
              Handmade Order Details
            </h4>
            <div style={{ border: '1px solid var(--color-border)', borderRadius: '12px', overflow: 'hidden' }}>
              {order.items.map((item, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    borderBottom: index < order.items.length - 1 ? '1px solid var(--color-border)' : 'none',
                    backgroundColor: 'var(--color-ivory-pure)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      style={{ width: '42px', height: '42px', borderRadius: '6px', objectFit: 'cover' }}
                    />
                    <div>
                      <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', color: 'var(--color-burgundy-dark)', margin: 0 }}>
                        {item.productName}
                      </h5>
                      <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                        Size: {item.selectedSize} • Qty: {item.quantity}
                      </span>
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}

              {/* Totals Summary */}
              <div style={{ padding: '14px 16px', backgroundColor: 'var(--color-beige)', borderTop: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-charcoal-muted)', marginBottom: '4px' }}>
                  <span>Creations Subtotal:</span>
                  <span>₹{order.subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-charcoal-muted)', marginBottom: '8px' }}>
                  <span>Standard Delivery:</span>
                  <span>₹{order.deliveryCharge.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                  <span>Demonstration Grand Total:</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px' }}>₹{order.grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Address Coordinates */}
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '10px',
              backgroundColor: 'var(--color-ivory)',
              border: '1px solid var(--color-border)',
              fontSize: '12px',
              color: 'var(--color-charcoal-muted)',
            }}
          >
            <strong style={{ color: 'var(--color-burgundy-dark)', display: 'block', marginBottom: '2px' }}>
              Delivery Address:
            </strong>
            {order.shippingAddress.fullName} • {order.shippingAddress.phone}
            <br />
            {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            padding: '20px 28px',
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <button
            onClick={handleViewHistory}
            className="btn-secondary"
            style={{ padding: '10px 18px', fontSize: '11px' }}
          >
            View in Order History
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleWhatsAppInquiry}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '9999px',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                fontSize: '11px',
                fontWeight: 700,
                border: 'none',
              }}
            >
              <MessageCircle size={14} />
              <span>Inquire on WhatsApp</span>
            </button>

            <button
              onClick={() => setActiveConfirmedOrder(null)}
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '11px' }}
            >
              Continue Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
