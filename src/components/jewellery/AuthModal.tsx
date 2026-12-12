import React, { useState, useEffect, useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import {
  X,
  Lock,
  UserCheck,
  ShieldCheck,
  Eye,
  EyeOff,
  ShoppingBag,
  KeyRound,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    pendingCheckoutAuth,
    login,
    register,
    requestPasswordReset,
    resetPasswordWithCode,
    cartCount,
  } = useAarhaJewels();

  const modalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(modalRef, isAuthModalOpen);

  // Sign In fields
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPass, setShowSignInPass] = useState(false);

  // Register fields
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);

  // Recovery fields
  const [recoverEmail, setRecoverEmail] = useState('');
  const [recoverStep, setRecoverStep] = useState<'request' | 'reset'>('request');
  const [issuedDemoCode, setIssuedDemoCode] = useState<string | null>(null);
  const [recoverCode, setRecoverCode] = useState('');
  const [newRecoverPassword, setNewRecoverPassword] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setErrorMsg(null);
    setInfoMsg(null);
  }, [authModalMode, isAuthModalOpen]);

  useEffect(() => {
    if (!isAuthModalOpen) {
      setSignInPassword('');
      setRegPassword('');
      setConfirmPassword('');
      setNewRecoverPassword('');
      setRecoverStep('request');
      setIssuedDemoCode(null);
      setRecoverCode('');
      setErrorMsg(null);
      setInfoMsg(null);
    }
  }, [isAuthModalOpen]);

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAuthModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAuthModalOpen, setIsAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!signInEmail.trim() || !signInPassword) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login(signInEmail.trim(), signInPassword);
      if (!result.success) {
        setErrorMsg(result.error || 'Unable to sign in. Please verify your credentials.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !regEmail.trim() || !regPassword) {
      setErrorMsg('Please complete all required registration fields.');
      return;
    }
    if (regPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (regPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter to confirm.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await register({
        fullName: fullName.trim(),
        email: regEmail.trim(),
        password: regPassword,
        phone: phone.trim() || undefined,
      });
      if (!result.success) {
        setErrorMsg(result.error || 'Could not create account.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestReset = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!recoverEmail.trim()) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }

    const res = requestPasswordReset(recoverEmail.trim());
    if (!res.success) {
      setErrorMsg(res.error || 'No customer account found for this email.');
      return;
    }

    setIssuedDemoCode(res.demoCode || null);
    setRecoverStep('reset');
    setInfoMsg(
      'Local recovery code issued. Live email delivery activates once Supabase & email services are connected.'
    );
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!recoverCode.trim() || !newRecoverPassword) {
      setErrorMsg('Please enter the recovery code and your new password.');
      return;
    }
    if (newRecoverPassword.length < 8) {
      setErrorMsg('New password must be at least 8 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPasswordWithCode(
        recoverEmail.trim(),
        recoverCode.trim(),
        newRecoverPassword
      );
      if (!res.success) {
        setErrorMsg(res.error || 'Could not reset password.');
        return;
      }
      setAuthModalMode('signin');
      setSignInEmail(recoverEmail.trim());
      setInfoMsg('Password updated. You may now sign in with your new password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 0.9rem',
    backgroundColor: 'var(--color-ivory)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-charcoal)',
    fontSize: '0.9375rem',
    outline: 'none',
    minHeight: '44px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.7rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--color-charcoal-light)',
    marginBottom: '0.4rem',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
      className="modal-overlay"
      style={{ padding: '1rem' }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsAuthModalOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '470px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          backgroundColor: 'var(--color-white)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border-gold)',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Top Brand Header */}
        <div
          style={{
            backgroundColor: 'var(--color-teal)',
            color: 'var(--color-white)',
            padding: '1.5rem 1.75rem',
            position: 'relative',
          }}
        >
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            aria-label="Close account modal"
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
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
            }}
          >
            <X size={18} />
          </button>

          <p
            style={{
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-light)',
              marginBottom: '0.35rem',
            }}
          >
            Aarha Jewels Account
          </p>
          <h2
            id="auth-modal-heading"
            className="font-serif"
            style={{
              fontSize: '1.65rem',
              fontWeight: 500,
              lineHeight: 1.2,
              color: 'var(--color-white)',
            }}
          >
            {authModalMode === 'signin'
              ? 'Sign In to Your Account'
              : authModalMode === 'register'
              ? 'Create Customer Account'
              : 'Password Recovery'}
          </h2>
        </div>

        {/* Pending Checkout Banner */}
        {pendingCheckoutAuth && (
          <div
            style={{
              backgroundColor: 'rgba(214, 179, 106, 0.14)',
              borderBottom: '1px solid rgba(214, 179, 106, 0.35)',
              padding: '0.85rem 1.75rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
            }}
          >
            <ShoppingBag
              size={18}
              style={{ color: 'var(--color-teal-dark)', flexShrink: 0, marginTop: '2px' }}
              aria-hidden="true"
            />
            <p style={{ fontSize: '0.8125rem', lineHeight: 1.45, color: 'var(--color-charcoal)' }}>
              <strong>Account required for checkout:</strong> Sign in or create an account to place
              your order. Your {cartCount > 0 ? `${cartCount} shopping bag item${cartCount > 1 ? 's' : ''}` : 'shopping bag'} will stay saved.
            </p>
          </div>
        )}

        {/* Mode Switcher */}
        {authModalMode !== 'recover' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              borderBottom: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-ivory)',
            }}
            role="tablist"
            aria-label="Account authentication mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={authModalMode === 'signin'}
              onClick={() => setAuthModalMode('signin')}
              style={{
                padding: '0.9rem 1rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                border: 'none',
                borderBottom:
                  authModalMode === 'signin'
                    ? '2px solid var(--color-teal)'
                    : '2px solid transparent',
                backgroundColor:
                  authModalMode === 'signin' ? 'var(--color-white)' : 'transparent',
                color:
                  authModalMode === 'signin'
                    ? 'var(--color-teal)'
                    : 'var(--color-charcoal-light)',
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authModalMode === 'register'}
              onClick={() => setAuthModalMode('register')}
              style={{
                padding: '0.9rem 1rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                border: 'none',
                borderBottom:
                  authModalMode === 'register'
                    ? '2px solid var(--color-teal)'
                    : '2px solid transparent',
                backgroundColor:
                  authModalMode === 'register' ? 'var(--color-white)' : 'transparent',
                color:
                  authModalMode === 'register'
                    ? 'var(--color-teal)'
                    : 'var(--color-charcoal-light)',
              }}
            >
              Create Account
            </button>
          </div>
        )}

        <div style={{ padding: '1.75rem' }}>
          {errorMsg && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                padding: '0.85rem 1rem',
                marginBottom: '1.25rem',
                backgroundColor: 'rgba(158, 42, 43, 0.08)',
                border: '1px solid rgba(158, 42, 43, 0.3)',
                borderRadius: 'var(--radius-sm)',
                color: '#7F1D1D',
                fontSize: '0.84rem',
                lineHeight: 1.45,
              }}
            >
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div
              role="status"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                padding: '0.85rem 1rem',
                marginBottom: '1.25rem',
                backgroundColor: 'rgba(0, 128, 128, 0.08)',
                border: '1px solid rgba(0, 128, 128, 0.25)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--color-teal-dark)',
                fontSize: '0.84rem',
                lineHeight: 1.45,
              }}
            >
              <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{infoMsg}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {authModalMode === 'signin' && (
            <form onSubmit={handleSignInSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label htmlFor="auth-signin-email" style={labelStyle}>
                  Email Address *
                </label>
                <input
                  id="auth-signin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={inputStyle}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label htmlFor="auth-signin-password" style={labelStyle}>
                    Password *
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('recover')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      marginBottom: '0.4rem',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: 'var(--color-teal)',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    id="auth-signin-password"
                    type={showSignInPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="Enter your password"
                    style={{ ...inputStyle, paddingRight: '2.75rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignInPass((v) => !v)}
                    aria-label={showSignInPass ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '0.6rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      padding: '0.35rem',
                      color: 'var(--color-charcoal-light)',
                      cursor: 'pointer',
                    }}
                  >
                    {showSignInPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{ width: '100%', padding: '0.9rem 1.25rem', justifyContent: 'center' }}
              >
                <Lock size={16} aria-hidden="true" />
                <span>{isSubmitting ? 'Verifying...' : 'Sign In Securely'}</span>
              </button>

              <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', textAlign: 'center', lineHeight: 1.5 }}>
                New to Aarha Jewels?{' '}
                <button
                  type="button"
                  onClick={() => setAuthModalMode('register')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-teal)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Create an account
                </button>
              </p>
            </form>
          )}

          {/* REGISTER FORM */}
          {authModalMode === 'register' && (
            <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label htmlFor="auth-reg-name" style={labelStyle}>
                  Full Name *
                </label>
                <input
                  id="auth-reg-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="auth-reg-email" style={labelStyle}>
                  Email Address *
                </label>
                <input
                  id="auth-reg-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="auth-reg-phone" style={labelStyle}>
                  Mobile Number (Optional)
                </label>
                <input
                  id="auth-reg-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="auth-reg-password" style={labelStyle}>
                  Create Password * (min. 8 characters)
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="auth-reg-password"
                    type={showRegPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    style={{ ...inputStyle, paddingRight: '2.75rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPass((v) => !v)}
                    aria-label={showRegPass ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '0.6rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      padding: '0.35rem',
                      color: 'var(--color-charcoal-light)',
                      cursor: 'pointer',
                    }}
                  >
                    {showRegPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="auth-reg-confirm" style={labelStyle}>
                  Confirm Password *
                </label>
                <input
                  id="auth-reg-confirm"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  style={inputStyle}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{ width: '100%', padding: '0.9rem 1.25rem', justifyContent: 'center' }}
              >
                <UserCheck size={16} aria-hidden="true" />
                <span>{isSubmitting ? 'Creating Account...' : 'Create Account & Continue'}</span>
              </button>
            </form>
          )}

          {/* PASSWORD RECOVERY */}
          {authModalMode === 'recover' && (
            <div>
              {recoverStep === 'request' ? (
                <form onSubmit={handleRequestReset} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p style={{ fontSize: '0.875rem', lineHeight: 1.55, color: 'var(--color-charcoal-light)' }}>
                    Enter the email address associated with your customer account to request a
                    recovery code.
                  </p>
                  <div>
                    <label htmlFor="auth-recover-email" style={labelStyle}>
                      Registered Email Address *
                    </label>
                    <input
                      id="auth-recover-email"
                      type="email"
                      required
                      value={recoverEmail}
                      onChange={(e) => setRecoverEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={inputStyle}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', padding: '0.9rem', justifyContent: 'center' }}
                  >
                    <KeyRound size={16} aria-hidden="true" />
                    <span>Request Recovery Code</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleConfirmReset} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {issuedDemoCode && (
                    <div
                      style={{
                        padding: '0.85rem 1rem',
                        backgroundColor: 'var(--color-ivory)',
                        border: '1px solid var(--color-border-gold)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.8125rem',
                        color: 'var(--color-charcoal)',
                      }}
                    >
                      <span style={{ fontWeight: 600, color: 'var(--color-gold-dark)' }}>
                        [Local Development Code]
                      </span>{' '}
                      Your temporary recovery code is:{' '}
                      <strong className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.95rem' }}>
                        {issuedDemoCode}
                      </strong>
                    </div>
                  )}
                  <div>
                    <label htmlFor="auth-recover-code" style={labelStyle}>
                      6-Digit Recovery Code *
                    </label>
                    <input
                      id="auth-recover-code"
                      type="text"
                      required
                      value={recoverCode}
                      onChange={(e) => setRecoverCode(e.target.value)}
                      placeholder="Enter 6-digit code"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="auth-recover-newpass" style={labelStyle}>
                      New Password * (min. 8 characters)
                    </label>
                    <input
                      id="auth-recover-newpass"
                      type="password"
                      required
                      minLength={8}
                      value={newRecoverPassword}
                      onChange={(e) => setNewRecoverPassword(e.target.value)}
                      placeholder="Enter new password"
                      style={inputStyle}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{ width: '100%', padding: '0.9rem', justifyContent: 'center' }}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                    <span>{isSubmitting ? 'Updating...' : 'Reset Password'}</span>
                  </button>
                </form>
              )}

              <button
                type="button"
                onClick={() => setAuthModalMode('signin')}
                style={{
                  marginTop: '1rem',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-teal)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Back to Sign In
              </button>
            </div>
          )}

          {/* Local Mode Disclosure */}
          <div
            style={{
              marginTop: '1.35rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-border)',
              fontSize: '0.72rem',
              lineHeight: 1.5,
              color: 'var(--color-muted)',
              textAlign: 'center',
            }}
          >
            Phase 1 accounts are currently stored locally in your browser using salted SHA-256
            password hashing, ready for Supabase Auth migration at launch.
          </div>
        </div>
      </div>
    </div>
  );
};
