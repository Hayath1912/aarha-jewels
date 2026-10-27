import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { DemoOrderShippingAddress } from '../../types/jewellery';
import { DEFAULT_DELIVERY_CHARGE } from '../../data/aarhaJewelsData';
import {
  X,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Truck,
  FileText,
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartItems,
    cartTotal,
    placeDemoOrder,
    setActivePolicyModal,
    addToast,
    currentCustomer,
  } = useAarhaJewels();

  const [step, setStep] = useState<'details' | 'review'>('details');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState<DemoOrderShippingAddress>({
    fullName: currentCustomer?.fullName || '',
    email: currentCustomer?.email || '',
    phone: currentCustomer?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: 'Kochi',
    state: 'Kerala',
    pincode: '682036',
    deliveryNotes: '',
  });

  // Prefill if customer logs in or changes
  useEffect(() => {
    if (currentCustomer) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || currentCustomer.fullName,
        email: prev.email || currentCustomer.email,
        phone: prev.phone || currentCustomer.phone || '',
      }));
    }
  }, [currentCustomer]);

  const [errors, setErrors] = useState<Partial<Record<keyof DemoOrderShippingAddress, string>>>({});
  const [policyAcknowledged, setPolicyAcknowledged] = useState(false);
  const [policyError, setPolicyError] = useState(false);

  if (!isCheckoutOpen) return null;

  const deliveryCharge = DEFAULT_DELIVERY_CHARGE;
  const grandTotal = cartTotal + deliveryCharge;

  const validateDetails = (): boolean => {
    const newErrors: Partial<Record<keyof DemoOrderShippingAddress, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide an email address for order updates.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format.';
    }

    const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a contact phone number for delivery coordination.';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Phone number must contain at least 10 digits.';
    }

    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = 'Street address is required for delivery.';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required.';
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required.';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      newErrors.pincode = 'Please enter a valid 6-digit postal code.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateDetails()) {
      setStep('review');
    } else {
      addToast('Incomplete Information', 'Please complete all required delivery fields.', 'error');
    }
  };

  const handlePlaceOrder = () => {
    if (!policyAcknowledged) {
      setPolicyError(true);
      addToast('Policy Consent Required', 'Please confirm acknowledgement of our No-Cancellation policy.', 'warning');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const order = placeDemoOrder({
        shippingAddress: formData,
        policyAcknowledged: true,
        deliveryCharge,
      });

      setIsSubmitting(false);
      if (order) {
        setStep('details');
      }
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1020,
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
        onClick={() => !isSubmitting && setIsCheckoutOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '780px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1021,
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 28px',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock size={15} style={{ color: 'var(--color-gold-dark)' }} />
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold-dark)',
                }}
              >
                Secure Demonstration Checkout
              </span>
            </div>
            <h2
              id="checkout-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--color-burgundy-dark)',
                margin: '2px 0 0',
                fontWeight: 600,
              }}
            >
              Handmade Creations Order Booking
            </h2>
          </div>

          <button
            onClick={() => !isSubmitting && setIsCheckoutOpen(false)}
            aria-label="Close checkout modal"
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

        {/* Step Indicator */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-beige)',
            fontSize: '12px',
          }}
        >
          <div
            onClick={() => step === 'review' && !isSubmitting && setStep('details')}
            style={{
              flex: 1,
              padding: '12px 16px',
              textAlign: 'center',
              fontWeight: 600,
              color: step === 'details' ? 'var(--color-burgundy)' : 'var(--color-charcoal-muted)',
              borderBottom: step === 'details' ? '2px solid var(--color-burgundy)' : 'none',
              cursor: step === 'review' ? 'pointer' : 'default',
            }}
          >
            1. Contact & Delivery Details
          </div>
          <div
            style={{
              flex: 1,
              padding: '12px 16px',
              textAlign: 'center',
              fontWeight: 600,
              color: step === 'review' ? 'var(--color-burgundy)' : 'var(--color-charcoal-subtle)',
              borderBottom: step === 'review' ? '2px solid var(--color-burgundy)' : 'none',
            }}
          >
            2. Review & Policy Consent
          </div>
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px' }}>
          {step === 'details' ? (
            <form onSubmit={handleNextToReview} id="checkout-details-form">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Account Status Pill */}
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    backgroundColor: currentCustomer ? 'rgba(74, 21, 37, 0.05)' : 'var(--color-beige)',
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                  }}
                >
                  <span style={{ color: 'var(--color-charcoal-muted)' }}>
                    {currentCustomer ? (
                      <>
                        <strong style={{ color: 'var(--color-burgundy-dark)' }}>Registered Patron:</strong> Signed in as{' '}
                        {currentCustomer.fullName} ({currentCustomer.email}).
                      </>
                    ) : (
                      <>
                        <strong style={{ color: 'var(--color-burgundy-dark)' }}>Guest Shopping:</strong> No account required to check out. You can create one after booking.
                      </>
                    )}
                  </span>
                  <span
                    style={{
                      fontSize: '9px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontWeight: 700,
                      color: 'var(--color-gold-dark)',
                    }}
                  >
                    {currentCustomer ? 'Account Active' : 'Guest Mode'}
                  </span>
                </div>

                <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', margin: '0 0 4px' }}>
                    Recipient Information
                  </h3>
                  <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0 }}>
                    Please provide contact details for delivery confirmation and shipping updates.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label htmlFor="chk-name" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                    Full Legal Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Radhika Varma"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid',
                      borderColor: errors.fullName ? '#dc2626' : 'var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '13px',
                    }}
                  />
                  {errors.fullName && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.fullName}</p>}
                </div>

                {/* Email and Phone */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  <div>
                    <label htmlFor="chk-email" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@domain.com"
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid',
                        borderColor: errors.email ? '#dc2626' : 'var(--color-border)',
                        backgroundColor: 'var(--color-ivory)',
                        fontSize: '13px',
                      }}
                    />
                    {errors.email && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="chk-phone" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                      Mobile Number (For Delivery Coordination) *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98470 12345"
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid',
                        borderColor: errors.phone ? '#dc2626' : 'var(--color-border)',
                        backgroundColor: 'var(--color-ivory)',
                        fontSize: '13px',
                      }}
                    />
                    {errors.phone && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.phone}</p>}
                  </div>
                </div>

                {/* Delivery Address */}
                <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '12px', marginTop: '8px' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', margin: '0 0 4px' }}>
                    Delivery Address
                  </h3>
                  <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0 }}>
                    Consignments require physical recipient delivery confirmation.
                  </p>
                </div>

                <div>
                  <label htmlFor="chk-address1" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                    House / Villa / Suite & Street Address *
                  </label>
                  <input
                    id="chk-address1"
                    type="text"
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    placeholder="e.g. Villa 14, Royal Palms Enclave, Panampilly Nagar"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid',
                      borderColor: errors.addressLine1 ? '#dc2626' : 'var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '13px',
                    }}
                  />
                  {errors.addressLine1 && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.addressLine1}</p>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                  <div>
                    <label htmlFor="chk-city" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid var(--color-border)',
                        backgroundColor: 'var(--color-ivory)',
                        fontSize: '13px',
                      }}
                    />
                  </div>

                  <div>
                    <label htmlFor="chk-state" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                      State *
                    </label>
                    <input
                      id="chk-state"
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid var(--color-border)',
                        backgroundColor: 'var(--color-ivory)',
                        fontSize: '13px',
                      }}
                    />
                  </div>

                  <div>
                    <label htmlFor="chk-pin" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                      Pincode *
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid',
                        borderColor: errors.pincode ? '#dc2626' : 'var(--color-border)',
                        backgroundColor: 'var(--color-ivory)',
                        fontSize: '13px',
                      }}
                    />
                    {errors.pincode && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.pincode}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="chk-notes" style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '6px' }}>
                    Special Craft Notes / Delivery Preferences (Optional)
                  </label>
                  <textarea
                    id="chk-notes"
                    rows={2}
                    value={formData.deliveryNotes}
                    onChange={(e) => setFormData({ ...formData, deliveryNotes: e.target.value })}
                    placeholder="e.g. Size or fit preference notes..."
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '13px',
                      resize: 'none',
                    }}
                  />
                </div>
              </div>
            </form>
          ) : (
            /* Step 2: Order Summary & Review */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Demonstration Mode Alert Banner */}
              <div
                style={{
                  backgroundColor: 'var(--color-beige)',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  border: '1px solid rgba(197, 168, 128, 0.4)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <AlertCircle size={18} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--color-burgundy-dark)' }}>Demonstration Checkout Notice:</strong> No real payment gateway will be charged.
                  Placing this demonstration booking creates an order in <strong>Pending Payment</strong> status and activates a <strong>15-minute temporary stock reservation</strong> in your local browser store.
                </div>
              </div>

              {/* Order Items Table */}
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', marginBottom: '12px' }}>
                  Selected Handmade Pieces ({cartItems.length})
                </h3>

                <div style={{ border: '1px solid var(--color-border)', borderRadius: '12px', overflow: 'hidden' }}>
                  {cartItems.map((item, index) => (
                    <div
                      key={item.product.id}
                      style={{
                        padding: '14px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '14px',
                        borderBottom: index < cartItems.length - 1 ? '1px solid var(--color-border)' : 'none',
                        backgroundColor: index % 2 === 0 ? 'var(--color-ivory-pure)' : 'var(--color-ivory)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <img
                          src={item.product.primaryImage}
                          alt={item.product.name}
                          style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                        />
                        <div>
                          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', color: 'var(--color-burgundy-dark)', margin: '0 0 2px' }}>
                            {item.product.name}
                          </h4>
                          <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                            Option: {item.selectedSize || item.product.size} • Qty: {item.quantity}
                          </span>
                        </div>
                      </div>

                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address Review */}
              <div
                style={{
                  padding: '16px 18px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-ivory)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                    Delivery Address:
                  </span>
                  <button
                    onClick={() => setStep('details')}
                    style={{ fontSize: '11px', color: 'var(--color-burgundy)', fontWeight: 600 }}
                  >
                    Edit
                  </button>
                </div>
                <p style={{ fontSize: '13px', margin: '0 0 2px', fontWeight: 600 }}>{formData.fullName} ({formData.phone})</p>
                <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0 }}>
                  {formData.addressLine1}, {formData.city}, {formData.state} - {formData.pincode}
                </p>
              </div>

              {/* Price Breakdown */}
              <div
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: '18px',
                  backgroundColor: 'var(--color-ivory-pure)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
                  <span>Creations Subtotal:</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Truck size={14} style={{ color: 'var(--color-gold-dark)' }} />
                    <span style={{ color: 'var(--color-charcoal-muted)' }}>Standard Delivery:</span>
                  </div>
                  <span style={{ fontWeight: 600, color: 'var(--color-burgundy)' }}>₹{deliveryCharge}</span>
                </div>

                <div style={{ fontSize: '10px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: '-4px 0 6px' }}>
                  *₹200 flat delivery charge configured; rate subject to final client commercial confirmation.
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    borderTop: '1px solid var(--color-border)',
                    paddingTop: '12px',
                  }}
                >
                  <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-burgundy-dark)' }}>
                    Total Demonstration Amount:
                  </span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Mandatory Policy Consent Checkbox */}
              <div
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: policyError && !policyAcknowledged ? '1px solid #dc2626' : '1px solid var(--color-border)',
                  backgroundColor: policyError && !policyAcknowledged ? 'rgba(220, 38, 38, 0.04)' : 'var(--color-beige)',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={policyAcknowledged}
                    onChange={(e) => {
                      setPolicyAcknowledged(e.target.checked);
                      if (e.target.checked) setPolicyError(false);
                    }}
                    style={{ marginTop: '3px', accentColor: 'var(--color-burgundy)', width: '16px', height: '16px' }}
                  />
                  <div style={{ fontSize: '12px', color: 'var(--color-charcoal)', lineHeight: 1.5 }}>
                    <strong>Mandatory Policy Acknowledgement:</strong> I confirm and agree to the Aarha Jewels terms and the{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setActivePolicyModal('cancellation');
                      }}
                      style={{
                        color: 'var(--color-burgundy)',
                        textDecoration: 'underline',
                        fontWeight: 700,
                        padding: 0,
                      }}
                    >
                      Handmade Order & No-Cancellation Policy
                    </button>{' '}
                    for handmade stone creations once packaging or dispatch commences.
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', marginTop: '4px' }}>
                      *Legal wording prepared for client review and approval.
                    </span>
                  </div>
                </label>
                {policyError && !policyAcknowledged && (
                  <p style={{ fontSize: '11px', color: '#dc2626', margin: '6px 0 0 26px' }}>
                    You must acknowledge the No-Cancellation Policy to proceed.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div
          style={{
            padding: '20px 28px',
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {step === 'details' ? (
            <>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                className="btn-secondary"
                style={{ padding: '10px 20px', fontSize: '11px' }}
              >
                Return to Bag
              </button>
              <button
                type="submit"
                form="checkout-details-form"
                className="btn-primary"
                style={{ padding: '10px 24px', fontSize: '11px' }}
              >
                <span>Continue to Review</span>
                <ArrowRight size={14} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setStep('details')}
                className="btn-secondary"
                style={{ padding: '10px 20px', fontSize: '11px' }}
              >
                <ArrowLeft size={14} />
                <span>Back to Details</span>
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handlePlaceOrder}
                className="btn-primary"
                style={{
                  padding: '12px 28px',
                  fontSize: '12px',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'wait' : 'pointer',
                }}
              >
                {isSubmitting ? (
                  <span>Generating Demo Order...</span>
                ) : (
                  <>
                    <CheckCircle2 size={15} />
                    <span>Confirm Booking & 15-Min Reservation (₹{grandTotal.toLocaleString('en-IN')})</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
