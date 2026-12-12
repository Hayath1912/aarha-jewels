import React, { useState, useMemo } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import {
  ALL_ORDER_STATUSES,
  getAllowedNextStatuses,
} from '../../../services/orderLifecycle';
import { DemoOrder, DemoOrderStatus } from '../../../types/jewellery';
import { getOrderStatusBadgeStyle } from '../CustomerAccountView';
import {
  Search,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Clock,
  FileText,
} from 'lucide-react';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

interface AdminOrdersTabProps {
  mode: 'orders' | 'payments';
}

export const AdminOrdersTab: React.FC<AdminOrdersTabProps> = ({ mode }) => {
  const { allOrders, verifyPaymentAsAdmin, updateOrderStatusAsAdmin } = useAarhaJewels();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(
    mode === 'payments' ? 'Verification Pending' : 'all'
  );
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Per-order inline inputs
  const [paymentReasonMap, setPaymentReasonMap] = useState<Record<string, string>>({});
  const [nextStatusMap, setNextStatusMap] = useState<Record<string, DemoOrderStatus>>({});
  const [statusReasonMap, setStatusReasonMap] = useState<Record<string, string>>({});

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...allOrders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .filter((order) => {
        if (mode === 'payments') {
          if (statusFilter !== 'all' && order.paymentStatus !== statusFilter) return false;
        } else {
          if (statusFilter !== 'all' && order.status !== statusFilter) return false;
        }
        if (!q) return true;
        return (
          order.orderNumber.toLowerCase().includes(q) ||
          order.customerEmail.toLowerCase().includes(q) ||
          order.shippingAddress.fullName.toLowerCase().includes(q) ||
          (order.paymentSubmission?.referenceId || '').toLowerCase().includes(q)
        );
      });
  }, [allOrders, mode, statusFilter, search]);

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.6rem 0.8rem',
    backgroundColor: 'var(--color-ivory)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-charcoal)',
    fontSize: '0.84rem',
    minHeight: '40px',
  };

  const renderOrderCard = (order: DemoOrder) => {
    const isExpanded = expandedId === order.id;
    const allowedTransitions = getAllowedNextStatuses(order.status);
    const chosenNextStatus = nextStatusMap[order.id] || allowedTransitions[0] || '';
    const payNote = paymentReasonMap[order.id] || '';
    const statusNote = statusReasonMap[order.id] || '';

    const canVerifyPayment =
      order.status === 'Pending Payment' ||
      order.status === 'Payment Failed' ||
      order.paymentStatus === 'Verification Pending';

    return (
      <article
        key={order.id}
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '1.15rem 1.35rem',
            backgroundColor: 'rgba(248, 245, 239, 0.55)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span className="tabular-nums" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-charcoal)' }}>
                {order.orderNumber}
              </span>
              <span
                style={{
                  ...getOrderStatusBadgeStyle(order.status),
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  padding: '0.18rem 0.55rem',
                  borderRadius: '9999px',
                  textTransform: 'uppercase',
                }}
              >
                {order.status}
              </span>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  padding: '0.18rem 0.55rem',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border-strong)',
                  color: order.paymentStatus === 'Verification Pending' ? '#7A5C22' : 'var(--color-charcoal)',
                }}
              >
                Payment: {order.paymentStatus}
              </span>
            </div>

            <p style={{ fontSize: '0.8125rem', color: 'var(--color-charcoal-light)', marginTop: '0.3rem' }}>
              <strong>{order.shippingAddress.fullName}</strong> ({order.customerEmail}) ·{' '}
              <span className="tabular-nums">{formatINR(order.grandTotal)}</span> ·{' '}
              {new Date(order.createdAt).toLocaleString('en-IN')}
            </p>
            {order.paymentSubmission && (
              <p style={{ fontSize: '0.78rem', color: 'var(--color-teal-dark)', marginTop: '0.2rem', fontWeight: 600 }}>
                Customer UTR / Ref: <span className="tabular-nums">{order.paymentSubmission.referenceId}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => setExpandedId(isExpanded ? null : order.id)}
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.75rem', minHeight: '38px' }}
          >
            <span>{isExpanded ? 'Collapse' : mode === 'payments' ? 'Inspect Payment' : 'Manage Order'}</span>
            {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>

        {isExpanded && (
          <div style={{ padding: '1.35rem', borderTop: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="grid-2-col" style={{ gap: '1.25rem' }}>
              {/* Left Column: Items & Shipping */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-teal-dark)', marginBottom: '0.55rem' }}>
                    Ordered Items Snapshot
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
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
                </div>

                <div style={{ padding: '0.85rem', backgroundColor: 'var(--color-ivory)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                  <h4 style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-teal-dark)', marginBottom: '0.35rem' }}>
                    Delivery Details
                  </h4>
                  <p style={{ fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--color-charcoal-light)' }}>
                    <strong>{order.shippingAddress.fullName}</strong> · {order.shippingAddress.phone}
                    <br />
                    {order.shippingAddress.addressLine1}
                    {order.shippingAddress.addressLine2 ? `, ${order.shippingAddress.addressLine2}` : ''}
                    <br />
                    {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}
                    {order.shippingAddress.deliveryNotes ? (
                      <>
                        <br />
                        <em>Note: {order.shippingAddress.deliveryNotes}</em>
                      </>
                    ) : null}
                  </p>
                </div>
              </div>

              {/* Right Column: Controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* SEPARATE PAYMENT VERIFICATION PANEL */}
                <div style={{ padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-gold)', backgroundColor: 'rgba(214, 179, 106, 0.08)' }}>
                  <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-gold-dark)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.6rem' }}>
                    <ShieldCheck size={15} /> Separate Payment Verification Control
                  </h4>

                  {order.paymentSubmission ? (
                    <div style={{ fontSize: '0.82rem', marginBottom: '0.75rem', color: 'var(--color-charcoal)' }}>
                      <p><strong>Submitted Ref:</strong> <span className="tabular-nums">{order.paymentSubmission.referenceId}</span></p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                        Submitted at {new Date(order.paymentSubmission.submittedAt).toLocaleString('en-IN')}
                      </p>
                      {order.paymentSubmission.customerNotes && (
                        <p style={{ marginTop: '0.2rem' }}>Notes: {order.paymentSubmission.customerNotes}</p>
                      )}
                      {order.paymentSubmission.proofDataUrl && (
                        <div style={{ marginTop: '0.5rem' }}>
                          {order.paymentSubmission.proofDataUrl.startsWith('data:image/') ? (
                            <img
                              src={order.paymentSubmission.proofDataUrl}
                              alt="Uploaded customer payment screenshot"
                              style={{ maxWidth: '220px', maxHeight: '160px', borderRadius: '4px', border: '1px solid var(--color-border)' }}
                            />
                          ) : (
                            <a
                              href={order.paymentSubmission.proofDataUrl}
                              download={order.paymentSubmission.proofFileName || 'payment-proof.pdf'}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-teal)', fontWeight: 600 }}
                            >
                              <FileText size={14} /> Download {order.paymentSubmission.proofFileName || 'Proof File'}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '0.75rem' }}>
                      No payment UTR/proof submitted by customer yet.
                    </p>
                  )}

                  {canVerifyPayment && order.paymentStatus !== 'Verified' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      <input
                        type="text"
                        aria-label={`Verification note or failure reason for ${order.orderNumber}`}
                        value={payNote}
                        onChange={(e) =>
                          setPaymentReasonMap((prev) => ({ ...prev, [order.id]: e.target.value }))
                        }
                        placeholder="Optional approval note, or REQUIRED failure reason..."
                        style={inputStyle}
                      />
                      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => verifyPaymentAsAdmin(order.id, 'verify', payNote)}
                          style={{ padding: '0.5rem 0.9rem', fontSize: '0.75rem', minHeight: '38px' }}
                        >
                          <CheckCircle2 size={14} />
                          <span>Verify Payment → Confirm Order</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => verifyPaymentAsAdmin(order.id, 'fail', payNote)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            padding: '0.5rem 0.9rem',
                            fontSize: '0.75rem',
                            minHeight: '38px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid #9E2A2B',
                            backgroundColor: 'var(--color-white)',
                            color: '#9E2A2B',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <XCircle size={14} />
                          <span>Mark Payment Failed</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.78rem', color: '#145339', fontWeight: 600 }}>
                      Verified by {order.paymentVerification?.verifiedBy || 'Admin'}
                      {order.paymentVerification?.verifiedAt
                        ? ` on ${new Date(order.paymentVerification.verifiedAt).toLocaleString('en-IN')}`
                        : ''}
                    </p>
                  )}
                </div>

                {/* ORDER FULFILLMENT STATUS TRANSITION PANEL */}
                {mode === 'orders' && (
                  <div style={{ padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-white)' }}>
                    <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-teal-dark)', marginBottom: '0.55rem' }}>
                      Order Fulfillment Status Update
                    </h4>

                    {allowedTransitions.length === 0 ? (
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                        No further status transitions are available from <strong>{order.status}</strong>.
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        <select
                          aria-label={`Select next fulfillment status for ${order.orderNumber}`}
                          value={chosenNextStatus}
                          onChange={(e) =>
                            setNextStatusMap((prev) => ({
                              ...prev,
                              [order.id]: e.target.value as DemoOrderStatus,
                            }))
                          }
                          style={inputStyle}
                        >
                          {allowedTransitions.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          aria-label={`Reason for status update on ${order.orderNumber}`}
                          value={statusNote}
                          onChange={(e) =>
                            setStatusReasonMap((prev) => ({ ...prev, [order.id]: e.target.value }))
                          }
                          placeholder="Tracking number, dispatch partner, or reason (recommended)"
                          style={inputStyle}
                        />
                        <button
                          type="button"
                          className="btn-secondary"
                          disabled={!chosenNextStatus}
                          onClick={() => {
                            if (chosenNextStatus) {
                              updateOrderStatusAsAdmin(order.id, chosenNextStatus as DemoOrderStatus, statusNote);
                              setStatusReasonMap((prev) => ({ ...prev, [order.id]: '' }));
                            }
                          }}
                          style={{ alignSelf: 'flex-start', padding: '0.5rem 0.95rem', fontSize: '0.78rem', minHeight: '38px' }}
                        >
                          Update Status to {chosenNextStatus}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Audit Trail */}
            <div style={{ paddingTop: '0.9rem', borderTop: '1px solid var(--color-border)' }}>
              <h4 style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
                <Clock size={14} /> Order Status Audit Log
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {order.statusHistory.map((h, i) => (
                  <li key={i} style={{ fontSize: '0.78rem', color: 'var(--color-charcoal-light)' }}>
                    <strong>{h.previousStatus ? `${h.previousStatus} → ${h.status}` : h.status}</strong> ·{' '}
                    {new Date(h.timestamp).toLocaleString('en-IN')} · By {h.adminName || 'System'}
                    {h.reason ? ` · Reason: ${h.reason}` : h.note ? ` · ${h.note}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* Toolbar */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem 1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.85rem',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '340px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
          <input
            type="search"
            aria-label="Search orders by order ID, email, customer, or UTR"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order #, email, customer, or UTR..."
            style={{ ...inputStyle, paddingLeft: '2.2rem' }}
          />
        </div>

        <select
          aria-label="Filter orders by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ ...inputStyle, width: 'auto', minWidth: '210px' }}
        >
          <option value="all">{mode === 'payments' ? 'All Payment States' : 'All Order Statuses'}</option>
          {mode === 'payments'
            ? ['Awaiting Payment', 'Verification Pending', 'Verified', 'Failed'].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))
            : ALL_ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
        </select>
      </div>

      {filteredOrders.length === 0 ? (
        <div style={{ backgroundColor: 'var(--color-white)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '2.5rem 1.5rem', textAlign: 'center', color: 'var(--color-muted)' }}>
          No orders match the current filter.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredOrders.map(renderOrderCard)}
        </div>
      )}
    </div>
  );
};
