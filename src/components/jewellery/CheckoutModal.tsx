import React, { useState, useEffect, useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { getCartItemKey } from '../../services/orderLifecycle';
import { CustomerAddress } from '../../types/jewellery';
import {
  X,
  Lock,
  Truck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  QrCode,
  AlertCircle,
} from 'lucide-react';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartItems,
    cartTotal,
    revalidateCart,
    currentCustomer,
    openAuthModal,
    placeDemoOrder,
    saveAddresses,
    siteConfig,
    setActivePolicyModal,
    addToast,
  } = useAarhaJewels();

  const modalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(modalRef, isCheckoutOpen);

  const [step, setStep] = useState<'delivery' | 'review'>('delivery');
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

  // Delivery fields — never hardcode default cities/states/pincodes
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [saveAddressForFuture, setSaveAddressForFuture] = useState(true);

  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const applySavedAddress = (addr: CustomerAddress) => {
    setSelectedAddressId(addr.id);
    setFullName(addr.fullName);
    setPhone(addr.phone);
    setAddressLine1(addr.addressLine1);
    setAddressLine2(addr.addressLine2 || '');
    setCity(addr.city);
    setStateVal(addr.state);
    setPincode(addr.pincode);
    setFormError(null);
  };

  useEffect(() => {
    if (!isCheckoutOpen) {
      setStep('delivery');
      setPolicyAccepted(false);
      setFormError(null);
      return;
    }

    if (currentCustomer) {
      setEmail(currentCustomer.email);
      const saved = currentCustomer.addresses || [];
      const defaultAddr = saved.find((a) => a.isDefault) || saved[0];
      if (defaultAddr) {
        applySavedAddress(defaultAddr);
        setSaveAddressForFuture(false);
      } else {
        setSelectedAddressId(null);
        setFullName(currentCustomer.fullName);
        setPhone(currentCustomer.phone || '');
        setSaveAddressForFuture(true);
      }
    }
  }, [isCheckoutOpen, currentCustomer]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCheckoutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCheckoutOpen, setIsCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const deliveryCharge = siteConfig.deliveryChargeInr;
  const grandTotal = cartTotal + deliveryCharge;

  const validateDelivery = (): boolean => {
    if (!fullName.trim() || !email.trim() || !phone.trim() || !addressLine1.trim() || !city.trim() || !stateVal.trim() || !pincode.trim()) {
      setFormError('Please fill in all required delivery fields.');
      return false;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateDelivery()) return;

    // Mandatory pre-checkout revalidation of prices & stock
    const allValid = revalidateCart();
    if (!allValid) {
      addToast(
        'Bag Updated',
        'Item prices or stock quantities were adjusted to match live catalogue availability. Please review before confirming.',
        'warning'
      );
    }

    if (cartItems.length === 0) {
      setIsCheckoutOpen(false);
      return;
    }

    setStep('review');
  };

  const handlePlaceOrder = () => {
    if (!policyAccepted) {
      setFormError('Please acknowledge the shipping, cancellation, return, and payment policies to proceed.');
      return;
    }
    setFormError(null);

    if (currentCustomer && saveAddressForFuture && !selectedAddressId) {
      const existing = currentCustomer.addresses || [];
      const newAddr: CustomerAddress = {
        id: `addr-${Date.now()}`,
        label: existing.length === 0 ? 'Primary' : `Address ${existing.length + 1}`,
        fullName: fullName.trim(),
        phone: phone.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim() || undefined,
        city: city.trim(),
        state: stateVal.trim(),
        pincode: pincode.trim(),
        isDefault: existing.length === 0,
      };
      saveAddresses([...existing, newAddr]);
    }

    placeDemoOrder({
      shippingAddress: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim() || undefined,
        city: city.trim(),
        state: stateVal.trim(),
        pincode: pincode.trim(),
        deliveryNotes: deliveryNotes.trim() || undefined,
      },
      policyAcknowledged: true,
      deliveryCharge,
    });
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.72rem 0.85rem',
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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-heading"
      className="modal-overlay"
      style={{ padding: '1rem' }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsCheckoutOpen(false)}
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
              Authenticated Checkout · {step === 'delivery' ? 'Step 1 of 2' : 'Step 2 of 2'}
            </p>
            <h2 id="checkout-modal-heading" className="font-serif" style={{ fontSize: '1.55rem', color: 'var(--color-white)', lineHeight: 1.2 }}>
              {!currentCustomer
                ? 'Customer Sign-In Required'
                : step === 'delivery'
                ? 'Delivery Information'
                : 'Review Order & Payment Instructions'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            aria-label="Close checkout"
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
              <Lock size={34} style={{ color: 'var(--color-teal)', margin: '0 auto 1rem' }} />
              <h3 className="font-serif" style={{ fontSize: '1.45rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                Please Sign In Before Checkout
              </h3>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--color-charcoal-light)', maxWidth: '440px', margin: '0 auto 1.5rem' }}>
                Guest checkout is disabled so every order, payment verification update, and
                delivery record stays linked safely to your customer account. Your shopping bag is
                preserved automatically.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    openAuthModal('signin');
                  }}
                >
                  Sign In to Continue
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    openAuthModal('register');
                  }}
                >
                  Create Account
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-charcoal-light)', marginBottom: '1rem' }}>
                Your shopping bag is currently empty.
              </p>
              <button type="button" className="btn-primary" onClick={() => setIsCheckoutOpen(false)}>
                Return to Storefront
              </button>
            </div>
          ) : step === 'delivery' ? (
            <form onSubmit={handleContinueToReview} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {/* Saved Addresses Quick Selector */}
              {(currentCustomer.addresses || []).length > 0 && (
                <div style={{ padding: '0.9rem 1rem', backgroundColor: 'var(--color-ivory)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                  <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-teal-dark)', marginBottom: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={14} /> Saved Addresses
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {(currentCustomer.addresses || []).map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => applySavedAddress(addr)}
                        style={{
                          padding: '0.45rem 0.8rem',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          borderRadius: '9999px',
                          cursor: 'pointer',
                          border:
                            selectedAddressId === addr.id
                              ? '1.5px solid var(--color-teal)'
                              : '1px solid var(--color-border-strong)',
                          backgroundColor:
                            selectedAddressId === addr.id ? 'var(--color-teal-tint)' : 'var(--color-white)',
                          color: 'var(--color-charcoal)',
                        }}
                      >
                        {addr.label} ({addr.city})
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAddressId(null);
                        setAddressLine1('');
                        setAddressLine2('');
                        setCity('');
                        setStateVal('');
                        setPincode('');
                        setSaveAddressForFuture(true);
                      }}
                      style={{
                        padding: '0.45rem 0.8rem',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        borderRadius: '9999px',
                        cursor: 'pointer',
                        border:
                          selectedAddressId === null
                            ? '1.5px solid var(--color-teal)'
                            : '1px solid var(--color-border-strong)',
                        backgroundColor:
                          selectedAddressId === null ? 'var(--color-teal-tint)' : 'var(--color-white)',
                        color: 'var(--color-charcoal)',
                      }}
                    >
                      + Enter Different Address
                    </button>
                  </div>
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.8rem 1rem',
                    backgroundColor: 'rgba(158, 42, 43, 0.08)',
                    border: '1px solid rgba(158, 42, 43, 0.3)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#7F1D1D',
                    fontSize: '0.84rem',
                  }}
                >
                  <AlertCircle size={16} />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid-2-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="chk-fullname" style={labelStyle}>Recipient Full Name *</label>
                  <input id="chk-fullname" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="chk-email" style={labelStyle}>Account Email *</label>
                  <input id="chk-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
                </div>
              </div>

              <div className="grid-2-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="chk-phone" style={labelStyle}>Mobile Number *</label>
                  <input id="chk-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="chk-line1" style={labelStyle}>Street Address / Flat / Building *</label>
                  <input id="chk-line1" type="text" required value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)} placeholder="House / Flat No., Street" style={inputStyle} />
                </div>
              </div>

              <div>
                <label htmlFor="chk-line2" style={labelStyle}>Area / Landmark (Optional)</label>
                <input id="chk-line2" type="text" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)} placeholder="Locality or landmark" style={inputStyle} />
              </div>

              <div className="grid-3-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="chk-city" style={labelStyle}>City *</label>
                  <input id="chk-city" type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="chk-state" style={labelStyle}>State *</label>
                  <input id="chk-state" type="text" required value={stateVal} onChange={(e) => setStateVal(e.target.value)} placeholder="State" style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="chk-pin" style={labelStyle}>PIN Code *</label>
                  <input id="chk-pin" type="text" required maxLength={6} inputMode="numeric" value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="6-digit PIN" style={inputStyle} />
                </div>
              </div>

              <div>
                <label htmlFor="chk-notes" style={labelStyle}>Delivery Notes (Optional)</label>
                <input id="chk-notes" type="text" value={deliveryNotes} onChange={(e) => setDeliveryNotes(e.target.value)} placeholder="Preferred delivery hours or gift note" style={inputStyle} />
              </div>

              {!selectedAddressId && (
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--color-charcoal)', cursor: 'pointer' }}>
                  <input type="checkbox" checked={saveAddressForFuture} onChange={(e) => setSaveAddressForFuture(e.target.checked)} />
                  <span>Save this address to my customer account for future orders</span>
                </label>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--color-charcoal-light)' }}>
                  Order Total (incl. provisional shipping):{' '}
                  <strong className="tabular-nums" style={{ color: 'var(--color-charcoal)' }}>
                    {formatINR(grandTotal)}
                  </strong>
                </span>
                <button type="submit" className="btn-primary">
                  <span>Review Order</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {formError && (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.8rem 1rem',
                    backgroundColor: 'rgba(158, 42, 43, 0.08)',
                    border: '1px solid rgba(158, 42, 43, 0.3)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#7F1D1D',
                    fontSize: '0.84rem',
                  }}
                >
                  <AlertCircle size={16} />
                  <span>{formError}</span>
                </div>
              )}

              {/* Items Review */}
              <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '1rem 1.15rem' }}>
                <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-teal-dark)', marginBottom: '0.75rem' }}>
                  Items in Order ({cartItems.length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cartItems.map((item) => (
                    <div
                      key={getCartItemKey(item.product.id, item.selectedSize)}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}
                    >
                      <img
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                      />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                          {item.product.name}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                          Qty {item.quantity}
                          {item.selectedSize ? ` · Spec: ${item.selectedSize}` : ''}
                        </p>
                      </div>
                      <span className="tabular-nums" style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery & Payment Method Summary */}
              <div className="grid-2-col" style={{ gap: '1rem' }}>
                <div style={{ backgroundColor: 'var(--color-ivory)', borderRadius: 'var(--radius-sm)', padding: '1rem 1.1rem', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-teal-dark)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Truck size={14} /> Delivery Destination
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep('delivery')}
                      style={{ background: 'none', border: 'none', color: 'var(--color-teal)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Edit
                    </button>
                  </div>
                  <p style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--color-charcoal)' }}>
                    <strong>{fullName}</strong> · {phone}
                    <br />
                    {addressLine1}
                    {addressLine2 ? `, ${addressLine2}` : ''}
                    <br />
                    {city}, {stateVal} — {pincode}
                  </p>
                </div>

                <div style={{ backgroundColor: 'var(--color-ivory)', borderRadius: 'var(--radius-sm)', padding: '1rem 1.1rem', border: '1px solid var(--color-border)' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-teal-dark)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem' }}>
                    <QrCode size={14} /> Payment Process (Manual QR / Link)
                  </span>
                  <p style={{ fontSize: '0.8125rem', lineHeight: 1.55, color: 'var(--color-charcoal-light)' }}>
                    After placing this order, you will see the Aarha Jewels payment QR code and
                    link instructions. Orders enter <strong>Pending Payment</strong> until verified
                    by our team.
                  </p>
                </div>
              </div>

              {/* Totals */}
              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-charcoal-light)' }}>Items Subtotal</span>
                  <span className="tabular-nums">{formatINR(cartTotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-charcoal-light)' }}>
                    Shipping Charge <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>({siteConfig.shippingCoverageNote})</span>
                  </span>
                  <span className="tabular-nums">{formatINR(deliveryCharge)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-charcoal)', paddingTop: '0.35rem', borderTop: '1px solid var(--color-border)' }}>
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatINR(grandTotal)}</span>
                </div>
              </div>

              {/* Policy Acknowledgement */}
              <div style={{ padding: '0.9rem 1rem', backgroundColor: 'rgba(0, 128, 128, 0.05)', border: '1px solid rgba(0, 128, 128, 0.2)', borderRadius: 'var(--radius-sm)' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer', fontSize: '0.825rem', lineHeight: 1.5, color: 'var(--color-charcoal)' }}>
                  <input
                    type="checkbox"
                    checked={policyAccepted}
                    onChange={(e) => setPolicyAccepted(e.target.checked)}
                    style={{ marginTop: '0.2rem' }}
                  />
                  <span>
                    I have read and agree to the{' '}
                    <button type="button" onClick={() => setActivePolicyModal('shipping')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--color-teal)', textDecoration: 'underline', cursor: 'pointer', fontSize: 'inherit' }}>
                      Shipping Policy
                    </button>
                    ,{' '}
                    <button type="button" onClick={() => setActivePolicyModal('cancellation')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--color-teal)', textDecoration: 'underline', cursor: 'pointer', fontSize: 'inherit' }}>
                      Cancellation & Return Policies
                    </button>
                    , and{' '}
                    <button type="button" onClick={() => setActivePolicyModal('terms')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--color-teal)', textDecoration: 'underline', cursor: 'pointer', fontSize: 'inherit' }}>
                      Terms & Conditions
                    </button>
                    . I understand payment confirmation is verified manually by the team.
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn-secondary" onClick={() => setStep('delivery')}>
                  <ArrowLeft size={15} />
                  <span>Back to Delivery</span>
                </button>
                <button type="button" className="btn-primary" onClick={handlePlaceOrder}>
                  <CheckCircle2 size={16} />
                  <span>Place Order & View Payment QR / Link</span>
                </button>
              </div>
              <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.72rem', color: 'var(--color-muted)' }}>
                <ShieldCheck size={14} /> No automatic card charge or external gateway is active in Phase 1.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
