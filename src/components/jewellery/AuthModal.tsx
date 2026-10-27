import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { X, User, Mail, Phone, Lock, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    authPrefill,
    login,
    register,
  } = useAarhaJewels();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });

  const [errors, setErrors] = useState<{ fullName?: string; email?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync prefill details when modal opens
  useEffect(() => {
    if (isAuthModalOpen) {
      setFormData({
        fullName: authPrefill.fullName || '',
        email: authPrefill.email || '',
        phone: authPrefill.phone || '',
        password: '',
      });
      setErrors({});
    }
  }, [isAuthModalOpen, authPrefill]);

  if (!isAuthModalOpen) return null;

  const validate = () => {
    const errs: { fullName?: string; email?: string; phone?: string } = {};

    if (authModalMode === 'register' && !formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email format.';
    }

    if (formData.phone.trim()) {
      const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 10) {
        errs.phone = 'Phone number must contain at least 10 digits.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      if (authModalMode === 'signin') {
        const res = login(formData.email);
        setIsSubmitting(false);
      } else {
        const res = register({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          linkOrderId: authPrefill.pendingOrderId,
        });
        setIsSubmitting(false);
      }
    }, 400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1040,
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
        onClick={() => !isSubmitting && setIsAuthModalOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1041,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px 28px',
            backgroundColor: 'var(--color-burgundy)',
            color: 'var(--color-ivory)',
            position: 'relative',
          }}
        >
          <button
            onClick={() => !isSubmitting && setIsAuthModalOpen(false)}
            aria-label="Close account modal"
            style={{
              position: 'absolute',
              top: '18px',
              right: '18px',
              padding: '6px',
              borderRadius: '50%',
              color: 'var(--color-ivory)',
              opacity: 0.8,
            }}
          >
            <X size={18} />
          </button>

          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              display: 'block',
              marginBottom: '4px',
            }}
          >
            Aarha Jewels Patron Account
          </span>
          <h2
            id="auth-modal-title"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '24px',
              margin: 0,
              fontWeight: 500,
            }}
          >
            {authModalMode === 'signin' ? 'Sign In to Your Account' : 'Create a Patron Account'}
          </h2>
          <p style={{ fontSize: '12px', opacity: 0.85, margin: '6px 0 0', lineHeight: 1.5 }}>
            {authModalMode === 'signin'
              ? 'Access saved handcrafted pieces, delivery coordinates, and demonstration order history.'
              : 'Join our initiative community to track hand-formed stone creations and craft workshops.'}
          </p>
        </div>

        {/* Pending Order Link Callout if prefilled */}
        {authPrefill.pendingOrderId && (
          <div
            style={{
              backgroundColor: 'var(--color-beige)',
              borderBottom: '1px solid var(--color-border)',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12px',
              color: 'var(--color-burgundy-dark)',
            }}
          >
            <CheckCircle2 size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
            <span>
              Create an account now to automatically link demonstration order{' '}
              <strong>#{authPrefill.pendingOrderId}</strong>.
            </span>
          </div>
        )}

        {/* Tab Switcher */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setAuthModalMode('signin');
              setErrors({});
            }}
            style={{
              flex: 1,
              padding: '12px 16px',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: authModalMode === 'signin' ? 'var(--color-burgundy)' : 'var(--color-charcoal-muted)',
              borderBottom: authModalMode === 'signin' ? '2px solid var(--color-burgundy)' : 'none',
              backgroundColor: 'transparent',
              transition: 'all 0.15s ease',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthModalMode('register');
              setErrors({});
            }}
            style={{
              flex: 1,
              padding: '12px 16px',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: authModalMode === 'register' ? 'var(--color-burgundy)' : 'var(--color-charcoal-muted)',
              borderBottom: authModalMode === 'register' ? '2px solid var(--color-burgundy)' : 'none',
              backgroundColor: 'transparent',
              transition: 'all 0.15s ease',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Full Name (Registration only) */}
          {authModalMode === 'register' && (
            <div>
              <label
                htmlFor="auth-fullname"
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)',
                  display: 'block',
                  marginBottom: '6px',
                }}
              >
                Full Name *
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: errors.fullName ? '#dc2626' : 'var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                }}
              >
                <User size={15} style={{ color: 'var(--color-charcoal-muted)', marginRight: '10px', flexShrink: 0 }} />
                <input
                  id="auth-fullname"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Radhika Varma"
                  style={{
                    flex: 1,
                    border: 'none',
                    backgroundColor: 'transparent',
                    fontSize: '13px',
                    outline: 'none',
                    color: 'var(--color-charcoal)',
                  }}
                />
              </div>
              {errors.fullName && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.fullName}</p>}
            </div>
          )}

          {/* Email Address */}
          <div>
            <label
              htmlFor="auth-email"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--color-charcoal)',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Email Address *
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: errors.email ? '#dc2626' : 'var(--color-border)',
                backgroundColor: 'var(--color-ivory)',
              }}
            >
              <Mail size={15} style={{ color: 'var(--color-charcoal-muted)', marginRight: '10px', flexShrink: 0 }} />
              <input
                id="auth-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="patron@example.com"
                style={{
                  flex: 1,
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '13px',
                  outline: 'none',
                  color: 'var(--color-charcoal)',
                }}
              />
            </div>
            {errors.email && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.email}</p>}
          </div>

          {/* Phone (Registration optional) */}
          {authModalMode === 'register' && (
            <div>
              <label
                htmlFor="auth-phone"
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)',
                  display: 'block',
                  marginBottom: '6px',
                }}
              >
                Mobile Number (Optional)
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: errors.phone ? '#dc2626' : 'var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                }}
              >
                <Phone size={15} style={{ color: 'var(--color-charcoal-muted)', marginRight: '10px', flexShrink: 0 }} />
                <input
                  id="auth-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98470 12345"
                  style={{
                    flex: 1,
                    border: 'none',
                    backgroundColor: 'transparent',
                    fontSize: '13px',
                    outline: 'none',
                    color: 'var(--color-charcoal)',
                  }}
                />
              </div>
              {errors.phone && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{errors.phone}</p>}
            </div>
          )}

          {/* Demonstration Notice */}
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
              fontSize: '11px',
              color: 'var(--color-charcoal-muted)',
              lineHeight: 1.4,
            }}
          >
            <ShieldCheck size={14} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
            <span>
              <strong>Demonstration Authentication:</strong> Passwords are not stored externally. Entering any email allows test sign-in and demonstrates safe guest cart merging.
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary"
            style={{
              width: '100%',
              padding: '12px',
              justifyContent: 'center',
              marginTop: '6px',
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            <span>{authModalMode === 'signin' ? 'Sign In to Account' : 'Complete Account Registration'}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Footer Note */}
        <div
          style={{
            padding: '14px 28px',
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-ivory)',
            textAlign: 'center',
            fontSize: '11px',
            color: 'var(--color-charcoal-muted)',
          }}
        >
          <span>Browsing without an account? </span>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            style={{
              color: 'var(--color-burgundy)',
              fontWeight: 700,
              textDecoration: 'underline',
              padding: 0,
            }}
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};
