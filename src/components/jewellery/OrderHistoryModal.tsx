import React, { useState, useMemo } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { DemoOrder } from '../../types/jewellery';
import {
  X,
  Package,
  Clock,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Truck,
  ShieldCheck,
  Calendar,
  User,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

export const OrderHistoryModal: React.FC = () => {
  const {
    isOrderHistoryOpen,
    setIsOrderHistoryOpen,
    demoOrders,
    openWhatsAppModal,
    currentCustomer,
    logout,
    openAuthModal,
    confirmPaymentVerification,
    expirePendingReservation,
  } = useAarhaJewels();

  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  if (!isOrderHistoryOpen) return null;

  const toggleExpand = (id: string) => {
    setExpandedOrderId((prev) => (prev === id ? null : id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return { bg: 'rgba(34, 197, 94, 0.12)', text: '#15803d', border: 'rgba(34, 197, 94, 0.3)' };
      case 'Dispatched (Armoured Transit)':
        return { bg: 'rgba(59, 130, 246, 0.12)', text: '#1d4ed8', border: 'rgba(59, 130, 246, 0.3)' };
      case 'Atelier Processing':
        return { bg: 'rgba(217, 119, 6, 0.12)', text: '#b45309', border: 'rgba(217, 119, 6, 0.3)' };
      case 'Pending Payment':
        return { bg: 'rgba(197, 168, 128, 0.2)', text: 'var(--color-burgundy)', border: 'var(--color-gold)' };
      case 'Reservation Expired':
        return { bg: 'rgba(107, 114, 128, 0.12)', text: '#4b5563', border: 'rgba(107, 114, 128, 0.3)' };
      case 'Cancelled by Atelier':
        return { bg: 'rgba(220, 38, 38, 0.12)', text: '#b91c1c', border: 'rgba(220, 38, 38, 0.3)' };
      default:
        return { bg: 'var(--color-beige)', text: 'var(--color-burgundy-dark)', border: 'var(--color-border)' };
    }
  };

  const displayedOrders = useMemo(() => {
    if (currentCustomer) {
      return demoOrders.filter(
        (o) =>
          o.customerId === currentCustomer.id ||
          o.customerEmail?.toLowerCase() === currentCustomer.email.toLowerCase() ||
          o.shippingAddress.email?.toLowerCase() === currentCustomer.email.toLowerCase()
      );
    }
    return demoOrders;
  }, [demoOrders, currentCustomer]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-history-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1050,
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
        onClick={() => setIsOrderHistoryOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '720px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1051,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Package size={20} style={{ color: 'var(--color-burgundy-dark)' }} />
            <div>
              <h3
                id="order-history-title"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '20px',
                  color: 'var(--color-burgundy-dark)',
                  margin: 0,
                  fontWeight: 600,
                }}
              >
                Local Demonstration Orders ({displayedOrders.length})
              </h3>
              <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                {currentCustomer ? `Account: ${currentCustomer.fullName}` : 'Guest session records in local store'}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsOrderHistoryOpen(false)}
            aria-label="Close order history"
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

        {/* Account / Guest Mode Status Bar */}
        {currentCustomer ? (
          <div
            style={{
              padding: '12px 24px',
              backgroundColor: 'var(--color-beige)',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={15} style={{ color: 'var(--color-burgundy)' }} />
              <span>
                Signed in as: <strong style={{ color: 'var(--color-burgundy-dark)' }}>{currentCustomer.fullName}</strong> ({currentCustomer.email})
              </span>
            </div>
            <button
              onClick={logout}
              style={{
                fontSize: '11px',
                color: '#dc2626',
                fontWeight: 600,
                padding: '4px 10px',
                backgroundColor: 'transparent',
                border: '1px solid rgba(220, 38, 38, 0.2)',
                borderRadius: '6px',
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div
            style={{
              padding: '12px 24px',
              backgroundColor: 'var(--color-beige)',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={15} style={{ color: 'var(--color-gold-dark)' }} />
              <span style={{ color: 'var(--color-charcoal-muted)' }}>
                Browsing as <strong>Guest</strong>. Showing demonstration records saved in this browser.
              </span>
            </div>
            <button
              onClick={() => {
                setIsOrderHistoryOpen(false);
                openAuthModal('signin');
              }}
              className="btn-primary"
              style={{ padding: '6px 14px', fontSize: '11px' }}
            >
              Sign In / Register
            </button>
          </div>
        )}

        {/* Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {displayedOrders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <Package size={44} style={{ color: 'var(--color-charcoal-subtle)', opacity: 0.4, margin: '0 auto 12px' }} />
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', marginBottom: '6px' }}>
                No Demonstration Orders Found
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', margin: '0 0 20px' }}>
                Place a test order via our checkout to view local tracking and order breakdown.
              </p>
              <button
                onClick={() => setIsOrderHistoryOpen(false)}
                className="btn-primary"
                style={{ padding: '10px 22px', fontSize: '11px' }}
              >
                Explore Creations
              </button>
            </div>
          ) : (
            displayedOrders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              const statusStyle = getStatusColor(order.status);

              return (
                <div
                  key={order.id}
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    backgroundColor: 'var(--color-ivory)',
                    overflow: 'hidden',
                    transition: 'box-shadow 0.2s ease',
                  }}
                >
                  {/* Summary Bar */}
                  <div
                    onClick={() => toggleExpand(order.id)}
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      cursor: 'pointer',
                      backgroundColor: isExpanded ? 'var(--color-beige)' : 'var(--color-ivory)',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '17px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                          {order.orderNumber}
                        </span>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            padding: '3px 8px',
                            borderRadius: '9999px',
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.text,
                            border: `1px solid ${statusStyle.border}`,
                          }}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={12} />
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                        <span>•</span>
                        <span>{order.items.length} creation(s)</span>
                        <span>•</span>
                        <span style={{ fontWeight: 600, color: 'var(--color-burgundy)' }}>
                          ₹{order.grandTotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--color-burgundy)', fontWeight: 600 }}>
                        {isExpanded ? 'Hide Details' : 'View Details'}
                      </span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  {/* Expanded Breakdown */}
                  {isExpanded && (
                    <div style={{ padding: '20px', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-ivory-pure)' }}>
                      {/* Reservation Notice & Actions if Pending Payment */}
                      {order.status === 'Pending Payment' && (
                        <div
                          style={{
                            backgroundColor: 'rgba(197, 168, 128, 0.12)',
                            border: '1px solid var(--color-gold)',
                            borderRadius: '8px',
                            padding: '10px 14px',
                            marginBottom: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '8px',
                            fontSize: '11px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-burgundy-dark)' }}>
                            <Clock size={14} style={{ color: 'var(--color-burgundy)' }} />
                            <span>
                              <strong>15-Minute Temporary Stock Reservation:</strong> Units held awaiting verification.
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              onClick={() => confirmPaymentVerification(order.id)}
                              style={{
                                padding: '5px 12px',
                                borderRadius: '6px',
                                backgroundColor: 'var(--color-burgundy)',
                                color: 'var(--color-ivory)',
                                fontSize: '10px',
                                fontWeight: 700,
                                border: 'none',
                              }}
                              title="Simulate payment confirmation"
                            >
                              Simulate Payment
                            </button>
                            <button
                              onClick={() => expirePendingReservation(order.id)}
                              style={{
                                padding: '5px 12px',
                                borderRadius: '6px',
                                backgroundColor: 'var(--color-beige)',
                                color: 'var(--color-charcoal)',
                                border: '1px solid var(--color-border)',
                                fontSize: '10px',
                                fontWeight: 600,
                              }}
                              title="Simulate reservation expiration"
                            >
                              Release Hold
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Items List */}
                      <h5 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)', marginBottom: '10px' }}>
                        Ordered Creations
                      </h5>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                        {order.items.map((it, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '8px 12px',
                              borderRadius: '8px',
                              backgroundColor: 'var(--color-ivory)',
                              border: '1px solid var(--color-border)',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <img src={it.productImage} alt={it.productName} style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                              <div>
                                <h6 style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', color: 'var(--color-burgundy-dark)', margin: 0 }}>
                                  {it.productName}
                                </h6>
                                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                                  Option: {it.selectedSize} • Qty: {it.quantity}
                                </span>
                              </div>
                            </div>
                            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                              ₹{(it.price * it.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Recipient Coordinates */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '16px', fontSize: '12px' }}>
                        <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--color-beige)' }}>
                          <strong style={{ color: 'var(--color-burgundy-dark)', display: 'block', marginBottom: '2px' }}>
                            Client & Contact:
                          </strong>
                          {order.shippingAddress.fullName}
                          <br />
                          {order.shippingAddress.phone}
                          <br />
                          {order.shippingAddress.email}
                        </div>

                        <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--color-beige)' }}>
                          <strong style={{ color: 'var(--color-burgundy-dark)', display: 'block', marginBottom: '2px' }}>
                            Delivery Address:
                          </strong>
                          {order.shippingAddress.addressLine1}
                          <br />
                          {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                        </div>
                      </div>

                      {/* Status History Logs */}
                      {order.statusHistory && order.statusHistory.length > 0 && (
                        <div style={{ marginBottom: '16px' }}>
                          <h5 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)', marginBottom: '8px' }}>
                            Status Audit History
                          </h5>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {order.statusHistory.map((h, i) => (
                              <div key={i} style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                                <Clock size={12} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                  <strong style={{ color: 'var(--color-burgundy-dark)' }}>{h.status}</strong> •{' '}
                                  {new Date(h.timestamp).toLocaleString('en-IN')}: {h.note}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => {
                            setIsOrderHistoryOpen(false);
                            openWhatsAppModal({
                              type: 'order',
                              title: order.items[0]?.productName,
                              ref: order.orderNumber,
                            });
                          }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 16px',
                            borderRadius: '9999px',
                            backgroundColor: '#25D366',
                            color: '#FFFFFF',
                            fontSize: '11px',
                            fontWeight: 700,
                            border: 'none',
                          }}
                        >
                          <MessageCircle size={13} />
                          <span>WhatsApp Desk for this Order</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
