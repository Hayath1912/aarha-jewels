import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { CustomerAddress, DemoOrder, DemoOrderStatus } from '../../types/jewellery';
import {
  User,
  MapPin,
  Package,
  ShieldCheck,
  LogOut,
  Plus,
  Trash2,
  Star,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Lock,
  MessageCircle,
  ExternalLink,
  Upload,
} from 'lucide-react';

type AccountTab = 'orders' | 'profile' | 'addresses' | 'security';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getOrderStatusBadgeStyle(status: DemoOrderStatus): React.CSSProperties {
  switch (status) {
    case 'Confirmed':
    case 'Delivered':
      return {
        backgroundColor: 'rgba(29, 107, 74, 0.12)',
        color: '#145339',
        border: '1px solid rgba(29, 107, 74, 0.28)',
      };
    case 'Processing':
    case 'Shipped':
      return {
        backgroundColor: 'rgba(0, 128, 128, 0.12)',
        color: '#004747',
        border: '1px solid rgba(0, 128, 128, 0.28)',
      };
    case 'Payment Failed':
    case 'Cancelled':
      return {
        backgroundColor: 'rgba(158, 42, 43, 0.1)',
        color: '#7F1D1D',
        border: '1px solid rgba(158, 42, 43, 0.28)',
      };
    case 'Refunded':
      return {
        backgroundColor: 'rgba(52, 52, 52, 0.1)',
        color: '#343434',
        border: '1px solid rgba(52, 52, 52, 0.25)',
      };
    case 'Pending Payment':
    default:
      return {
        backgroundColor: 'rgba(214, 179, 106, 0.18)',
        color: '#7A5C22',
        border: '1px solid rgba(214, 179, 106, 0.4)',
      };
  }
}

export const CustomerAccountView: React.FC = () => {
  const {
    currentCustomer,
    customerOrders,
    openAuthModal,
    logout,
    updateProfile,
    saveAddresses,
    changePassword,
    navigateTo,
    setActiveConfirmedOrder,
    openWhatsAppModal,
    addToast,
  } = useAarhaJewels();

  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Profile state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  // Address form state
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrFullName, setAddrFullName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrLine1, setAddrLine1] = useState('');
  const [addrLine2, setAddrLine2] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPincode, setAddrPincode] = useState('');
  const [addrIsDefault, setAddrIsDefault] = useState(true);

  // Password state
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passSubmitting, setPassSubmitting] = useState(false);

  useEffect(() => {
    if (currentCustomer) {
      setFullName(currentCustomer.fullName);
      setPhone(currentCustomer.phone || '');
    }
  }, [currentCustomer]);

  if (!currentCustomer) {
    return (
      <section style={{ padding: '4rem 0 5rem', backgroundColor: 'var(--color-ivory)' }}>
        <div className="content-container">
          <div
            style={{
              maxWidth: '540px',
              margin: '0 auto',
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-border-gold)',
              borderRadius: 'var(--radius-md)',
              padding: '2.5rem 2rem',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-teal-tint)',
                color: 'var(--color-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
              }}
            >
              <Lock size={22} />
            </div>
            <p className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
              Customer Portal
            </p>
            <h1 className="font-serif" style={{ fontSize: '2rem', color: 'var(--color-charcoal)', marginBottom: '0.75rem' }}>
              Sign In to View Your Account
            </h1>
            <p style={{ fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--color-charcoal-light)', marginBottom: '1.75rem' }}>
              Your profile, saved delivery addresses, payment status, and order history are private
              to your signed-in customer account.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => openAuthModal('signin')}
              >
                Sign In
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => openAuthModal('register')}
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const addresses = currentCustomer.addresses || [];

  const resetAddressForm = () => {
    setIsAddingAddress(false);
    setEditingAddressId(null);
    setAddrLabel('Home');
    setAddrFullName(currentCustomer.fullName);
    setAddrPhone(currentCustomer.phone || '');
    setAddrLine1('');
    setAddrLine2('');
    setAddrCity('');
    setAddrState('');
    setAddrPincode('');
    setAddrIsDefault(addresses.length === 0);
  };

  const handleStartAddAddress = () => {
    resetAddressForm();
    setIsAddingAddress(true);
  };

  const handleEditAddress = (addr: CustomerAddress) => {
    setEditingAddressId(addr.id);
    setIsAddingAddress(true);
    setAddrLabel(addr.label);
    setAddrFullName(addr.fullName);
    setAddrPhone(addr.phone);
    setAddrLine1(addr.addressLine1);
    setAddrLine2(addr.addressLine2 || '');
    setAddrCity(addr.city);
    setAddrState(addr.state);
    setAddrPincode(addr.pincode);
    setAddrIsDefault(Boolean(addr.isDefault));
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrFullName.trim() || !addrPhone.trim() || !addrLine1.trim() || !addrCity.trim() || !addrState.trim() || !addrPincode.trim()) {
      addToast('Missing Fields', 'Please complete all required address fields.', 'warning');
      return;
    }

    const id = editingAddressId || `addr-${Date.now()}`;
    const newAddr: CustomerAddress = {
      id,
      label: addrLabel.trim() || 'Address',
      fullName: addrFullName.trim(),
      phone: addrPhone.trim(),
      addressLine1: addrLine1.trim(),
      addressLine2: addrLine2.trim() || undefined,
      city: addrCity.trim(),
      state: addrState.trim(),
      pincode: addrPincode.trim(),
      isDefault: addrIsDefault || addresses.length === 0,
    };

    const nextList = editingAddressId
      ? addresses.map((a) => (a.id === editingAddressId ? newAddr : a))
      : [...addresses, newAddr];

    const normalized = newAddr.isDefault
      ? nextList.map((a) => ({ ...a, isDefault: a.id === newAddr.id }))
      : nextList;

    saveAddresses(normalized);
    resetAddressForm();
  };

  const handleDeleteAddress = (id: string) => {
    const filtered = addresses.filter((a) => a.id !== id);
    if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
      filtered[0] = { ...filtered[0], isDefault: true };
    }
    saveAddresses(filtered);
  };

  const handleSetDefaultAddress = (id: string) => {
    saveAddresses(addresses.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      addToast('Validation Error', 'Full name cannot be empty.', 'warning');
      return;
    }
    updateProfile({ fullName: fullName.trim(), phone: phone.trim() || undefined });
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length < 8) {
      addToast('Password Too Short', 'New password must be at least 8 characters.', 'warning');
      return;
    }
    if (newPass !== confirmPass) {
      addToast('Password Mismatch', 'New passwords do not match.', 'warning');
      return;
    }

    setPassSubmitting(true);
    try {
      const res = await changePassword(currentPass, newPass);
      if (res.success) {
        setCurrentPass('');
        setNewPass('');
        setConfirmPass('');
      }
    } finally {
      setPassSubmitting(false);
    }
  };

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

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.6875rem',
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--color-charcoal-light)',
    marginBottom: '0.35rem',
  };

  return (
    <section style={{ padding: '2.5rem 0 4.5rem', backgroundColor: 'var(--color-ivory)' }}>
      <div className="content-container">
        {/* Breadcrumb / Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div>
            <button
              type="button"
              onClick={() => navigateTo({ view: 'shop' })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'none',
                border: 'none',
                padding: 0,
                marginBottom: '0.6rem',
                color: 'var(--color-teal)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={15} />
              <span>Continue Browsing Catalogue</span>
            </button>
            <h1 className="font-serif" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', color: 'var(--color-charcoal)' }}>
              Welcome, {currentCustomer.fullName}
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-charcoal-light)', marginTop: '0.25rem' }}>
              {currentCustomer.email} · Customer Account
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {currentCustomer.role === 'admin' && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigateTo({ view: 'admin' })}
              >
                <ExternalLink size={15} />
                <span>Open Admin Portal</span>
              </button>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                logout();
                navigateTo({ view: 'home' });
              }}
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Customer account sections"
          style={{
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto',
            paddingBottom: '0.5rem',
            marginBottom: '1.75rem',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          {(
            [
              { id: 'orders', label: `Orders (${customerOrders.length})`, icon: Package },
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'addresses', label: `Addresses (${addresses.length})`, icon: MapPin },
              { id: 'security', label: 'Security', icon: ShieldCheck },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.65rem 1.15rem',
                  borderRadius: '9999px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  minHeight: '44px',
                  border: isSelected ? '1px solid var(--color-teal)' : '1px solid var(--color-border)',
                  backgroundColor: isSelected ? 'var(--color-teal)' : 'var(--color-white)',
                  color: isSelected ? 'var(--color-white)' : 'var(--color-charcoal)',
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {customerOrders.length === 0 ? (
              <div
                style={{
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '3rem 1.5rem',
                  textAlign: 'center',
                }}
              >
                <Package size={32} style={{ color: 'var(--color-teal)', margin: '0 auto 0.9rem', opacity: 0.7 }} />
                <h2 className="font-serif" style={{ fontSize: '1.45rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                  No Orders Placed Yet
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-light)', marginBottom: '1.5rem' }}>
                  Explore handmade stone-bead creations and place your first order from your bag.
                </p>
                <button type="button" className="btn-primary" onClick={() => navigateTo({ view: 'shop' })}>
                  Browse Creations
                </button>
              </div>
            ) : (
              customerOrders.map((order: DemoOrder) => {
                const isExpanded = expandedOrderId === order.id;
                const needsPaymentAction =
                  (order.status === 'Pending Payment' || order.status === 'Payment Failed') &&
                  order.paymentStatus !== 'Verified';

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
                        padding: '1.25rem 1.5rem',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                        backgroundColor: 'rgba(248, 245, 239, 0.5)',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                          <span className="tabular-nums" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-charcoal)' }}>
                            {order.orderNumber}
                          </span>
                          <span
                            style={{
                              ...getOrderStatusBadgeStyle(order.status),
                              fontSize: '0.6875rem',
                              fontWeight: 600,
                              padding: '0.2rem 0.6rem',
                              borderRadius: '9999px',
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                            }}
                          >
                            {order.status}
                          </span>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 600,
                              padding: '0.2rem 0.6rem',
                              borderRadius: '9999px',
                              backgroundColor: 'var(--color-ivory)',
                              border: '1px solid var(--color-border)',
                              color: 'var(--color-charcoal-light)',
                            }}
                          >
                            Payment: {order.paymentStatus}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginTop: '0.35rem' }}>
                          Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} ·{' '}
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s) ·{' '}
                          <strong className="tabular-nums" style={{ color: 'var(--color-charcoal)' }}>
                            {formatINR(order.grandTotal)}
                          </strong>
                        </p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                        {needsPaymentAction && (
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={() => setActiveConfirmedOrder(order)}
                            style={{ padding: '0.55rem 0.95rem', fontSize: '0.75rem' }}
                          >
                            <Upload size={14} />
                            <span>
                              {order.paymentStatus === 'Verification Pending'
                                ? 'View Submitted Proof'
                                : 'Complete / Submit Payment'}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                          style={{ padding: '0.55rem 0.9rem', fontSize: '0.75rem' }}
                        >
                          <span>{isExpanded ? 'Hide Details' : 'Track & Details'}</span>
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--color-border)' }}>
                        <div className="grid-2-col" style={{ gap: '1.5rem' }}>
                          {/* Items Snapshot */}
                          <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-teal-dark)', marginBottom: '0.75rem' }}>
                              Ordered Items Snapshot
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              {order.items.map((item, idx) => (
                                <div key={`${item.productId}-${idx}`} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                  <img
                                    src={item.productImage}
                                    alt={item.productName}
                                    style={{
                                      width: '48px',
                                      height: '48px',
                                      objectFit: 'cover',
                                      borderRadius: 'var(--radius-sm)',
                                      border: '1px solid var(--color-border)',
                                      flexShrink: 0,
                                    }}
                                  />
                                  <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                                      {item.productName}
                                    </p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                                      Qty {item.quantity}
                                      {item.selectedSize ? ` · Spec: ${item.selectedSize}` : ''}
                                      {' · '}
                                      <span className="tabular-nums">{formatINR(item.price)}</span> each
                                    </p>
                                  </div>
                                  <span className="tabular-nums" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                                    {formatINR(item.price * item.quantity)}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--color-muted)' }}>Subtotal</span>
                                <span className="tabular-nums">{formatINR(order.subtotal)}</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--color-muted)' }}>Shipping (Provisional)</span>
                                <span className="tabular-nums">{formatINR(order.deliveryCharge)}</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, paddingTop: '0.25rem', color: 'var(--color-charcoal)' }}>
                                <span>Total Payable</span>
                                <span className="tabular-nums">{formatINR(order.grandTotal)}</span>
                              </div>
                            </div>
                          </div>

                          {/* Delivery & Status History */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                            <div>
                              <h3 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-teal-dark)', marginBottom: '0.45rem' }}>
                                Delivery Address
                              </h3>
                              <p style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--color-charcoal-light)' }}>
                                <strong>{order.shippingAddress.fullName}</strong> · {order.shippingAddress.phone}
                                <br />
                                {order.shippingAddress.addressLine1}
                                {order.shippingAddress.addressLine2 ? `, ${order.shippingAddress.addressLine2}` : ''}
                                <br />
                                {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}
                              </p>
                            </div>

                            {order.paymentSubmission && (
                              <div style={{ padding: '0.75rem 0.9rem', backgroundColor: 'var(--color-ivory)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                                <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-teal-dark)' }}>
                                  Submitted Payment Reference
                                </p>
                                <p className="tabular-nums" style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '0.2rem' }}>
                                  Ref: {order.paymentSubmission.referenceId}
                                </p>
                                {order.paymentVerification?.reason && (
                                  <p style={{ fontSize: '0.8rem', color: '#7F1D1D', marginTop: '0.25rem' }}>
                                    Verification Note: {order.paymentVerification.reason}
                                  </p>
                                )}
                              </div>
                            )}

                            <div>
                              <h3 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-teal-dark)', marginBottom: '0.5rem' }}>
                                Order Status Timeline
                              </h3>
                              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {order.statusHistory.map((step, sIdx) => (
                                  <li key={sIdx} style={{ fontSize: '0.8125rem', paddingLeft: '0.75rem', borderLeft: '2px solid var(--color-gold)' }}>
                                    <div style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>
                                      {step.status}
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                                      {new Date(step.timestamp).toLocaleString('en-IN')}
                                      {step.note ? ` — ${step.note}` : ''}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => setActiveConfirmedOrder(order)}
                                style={{ padding: '0.5rem 0.85rem', fontSize: '0.75rem' }}
                              >
                                View Payment Instructions
                              </button>
                              <button
                                type="button"
                                className="btn-secondary"
                                onClick={() =>
                                  openWhatsAppModal({
                                    type: 'order',
                                    title: `Order ${order.orderNumber}`,
                                    ref: order.orderNumber,
                                  })
                                }
                                style={{ padding: '0.5rem 0.85rem', fontSize: '0.75rem' }}
                              >
                                <MessageCircle size={14} />
                                <span>Order Support</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: PROFILE */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleProfileSave}
            style={{
              maxWidth: '560px',
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
            }}
          >
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--color-charcoal)' }}>
              Personal Details
            </h2>

            <div>
              <label htmlFor="acc-profile-email" style={labelStyle}>
                Account Email (Read-Only)
              </label>
              <input
                id="acc-profile-email"
                type="email"
                value={currentCustomer.email}
                disabled
                style={{ ...inputStyle, opacity: 0.7, cursor: 'not-allowed' }}
              />
            </div>

            <div>
              <label htmlFor="acc-profile-name" style={labelStyle}>
                Full Name *
              </label>
              <input
                id="acc-profile-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="acc-profile-phone" style={labelStyle}>
                Mobile Number
              </label>
              <input
                id="acc-profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                style={inputStyle}
              />
            </div>

            <div>
              <button type="submit" className="btn-primary">
                Save Profile Changes
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: SAVED ADDRESSES */}
        {activeTab === 'addresses' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--color-charcoal)' }}>
                Saved Delivery Addresses
              </h2>
              {!isAddingAddress && (
                <button type="button" className="btn-primary" onClick={handleStartAddAddress}>
                  <Plus size={16} />
                  <span>Add New Address</span>
                </button>
              )}
            </div>

            {isAddingAddress && (
              <form
                onSubmit={handleSaveAddress}
                style={{
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border-gold)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <h3 className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)' }}>
                  {editingAddressId ? 'Edit Address' : 'New Delivery Address'}
                </h3>
                <div className="grid-2-col" style={{ gap: '1rem' }}>
                  <div>
                    <label htmlFor="addr-label" style={labelStyle}>Label (e.g. Home, Work)</label>
                    <input id="addr-label" type="text" value={addrLabel} onChange={(e) => setAddrLabel(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="addr-name" style={labelStyle}>Recipient Full Name *</label>
                    <input id="addr-name" type="text" required value={addrFullName} onChange={(e) => setAddrFullName(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="addr-phone" style={labelStyle}>Recipient Phone *</label>
                    <input id="addr-phone" type="tel" required value={addrPhone} onChange={(e) => setAddrPhone(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="addr-line1" style={labelStyle}>Address Line 1 *</label>
                    <input id="addr-line1" type="text" required value={addrLine1} onChange={(e) => setAddrLine1(e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label htmlFor="addr-line2" style={labelStyle}>Address Line 2 / Landmark</label>
                  <input id="addr-line2" type="text" value={addrLine2} onChange={(e) => setAddrLine2(e.target.value)} style={inputStyle} />
                </div>
                <div className="grid-3-col" style={{ gap: '1rem' }}>
                  <div>
                    <label htmlFor="addr-city" style={labelStyle}>City *</label>
                    <input id="addr-city" type="text" required value={addrCity} onChange={(e) => setAddrCity(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="addr-state" style={labelStyle}>State *</label>
                    <input id="addr-state" type="text" required value={addrState} onChange={(e) => setAddrState(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="addr-pin" style={labelStyle}>PIN Code *</label>
                    <input id="addr-pin" type="text" required value={addrPincode} onChange={(e) => setAddrPincode(e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={addrIsDefault} onChange={(e) => setAddrIsDefault(e.target.checked)} />
                  <span>Set as default delivery address</span>
                </label>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn-primary">Save Address</button>
                  <button type="button" className="btn-secondary" onClick={resetAddressForm}>Cancel</button>
                </div>
              </form>
            )}

            {addresses.length === 0 && !isAddingAddress ? (
              <div
                style={{
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '2.25rem 1.5rem',
                  textAlign: 'center',
                }}
              >
                <p style={{ color: 'var(--color-charcoal-light)', fontSize: '0.9rem' }}>
                  No saved addresses yet. Add a delivery address for faster checkout.
                </p>
              </div>
            ) : (
              <div className="grid-2-col" style={{ gap: '1rem' }}>
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    style={{
                      backgroundColor: 'var(--color-white)',
                      border: addr.isDefault ? '1.5px solid var(--color-teal)' : '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.85rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-teal-dark)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-gold-dark)' }}>
                            <Star size={12} fill="currentColor" /> Default
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '0.875rem', lineHeight: 1.55, color: 'var(--color-charcoal)' }}>
                        <strong>{addr.fullName}</strong> · {addr.phone}
                        <br />
                        {addr.addressLine1}
                        {addr.addressLine2 ? `, ${addr.addressLine2}` : ''}
                        <br />
                        {addr.city}, {addr.state} — {addr.pincode}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn-secondary" onClick={() => handleEditAddress(addr)} style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', minHeight: '36px' }}>
                        Edit
                      </button>
                      {!addr.isDefault && (
                        <button type="button" className="btn-secondary" onClick={() => handleSetDefaultAddress(addr.id)} style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', minHeight: '36px' }}>
                          Make Default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteAddress(addr.id)}
                        aria-label={`Delete ${addr.label} address`}
                        style={{
                          marginLeft: 'auto',
                          background: 'none',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.4rem 0.65rem',
                          color: '#9E2A2B',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SECURITY */}
        {activeTab === 'security' && (
          <form
            onSubmit={handlePasswordChange}
            style={{
              maxWidth: '520px',
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--color-charcoal)' }}>
              Change Password
            </h2>
            <div>
              <label htmlFor="sec-curr-pass" style={labelStyle}>Current Password *</label>
              <input id="sec-curr-pass" type="password" required value={currentPass} onChange={(e) => setCurrentPass(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label htmlFor="sec-new-pass" style={labelStyle}>New Password * (min. 8 characters)</label>
              <input id="sec-new-pass" type="password" required minLength={8} value={newPass} onChange={(e) => setNewPass(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label htmlFor="sec-confirm-pass" style={labelStyle}>Confirm New Password *</label>
              <input id="sec-confirm-pass" type="password" required minLength={8} value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <button type="submit" disabled={passSubmitting} className="btn-primary">
                {passSubmitting ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
