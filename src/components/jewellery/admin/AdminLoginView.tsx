import React, { useState } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import { Shield, Lock, ArrowLeft, Eye, EyeOff, AlertCircle, UserPlus } from 'lucide-react';

export const AdminLoginView: React.FC = () => {
  const {
    hasAdminAccount,
    currentCustomer,
    login,
    setupInitialAdmin,
    navigateTo,
  } = useAarhaJewels();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Please enter administrator email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await login(email.trim(), password, 'admin');
      if (!res.success) {
        setErrorMsg(res.error || 'Administrator credentials invalid.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInitialSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!fullName.trim() || !email.trim() || !password) {
      setErrorMsg('Please fill out all administrator setup fields.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Administrator password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await setupInitialAdmin({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });
      if (!res.success) {
        setErrorMsg(res.error || 'Could not configure administrator account.');
      }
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
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-ivory)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
      }}
    >
      <div
        style={{
          maxWidth: '480px',
          width: '100%',
          backgroundColor: 'var(--color-white)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border-gold)',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--color-teal-dark)',
            color: 'var(--color-white)',
            padding: '1.75rem',
          }}
        >
          <button
            type="button"
            onClick={() => navigateTo({ view: 'home' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'none',
              border: 'none',
              padding: 0,
              color: 'var(--color-gold-light)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: '0.85rem',
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to Storefront</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(214, 179, 106, 0.16)',
                border: '1px solid rgba(214, 179, 106, 0.35)',
                color: 'var(--color-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Shield size={20} />
            </div>
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-gold-light)' }}>
                Staff & Administration
              </p>
              <h1 className="font-serif" style={{ fontSize: '1.55rem', color: 'var(--color-white)', lineHeight: 1.2 }}>
                {hasAdminAccount ? 'Admin Portal Sign In' : 'Initial Admin Setup'}
              </h1>
            </div>
          </div>
        </div>

        <div style={{ padding: '1.75rem' }}>
          {currentCustomer && currentCustomer.role !== 'admin' && (
            <div
              style={{
                marginBottom: '1.15rem',
                padding: '0.85rem 1rem',
                backgroundColor: 'rgba(214, 179, 106, 0.15)',
                border: '1px solid rgba(214, 179, 106, 0.35)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8125rem',
                lineHeight: 1.5,
                color: 'var(--color-charcoal)',
              }}
            >
              You are currently signed in as customer <strong>{currentCustomer.email}</strong>, which
              does not carry administrator privileges. Sign in below with an administrator account.
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              style={{
                marginBottom: '1.15rem',
                padding: '0.85rem 1rem',
                backgroundColor: 'rgba(158, 42, 43, 0.08)',
                border: '1px solid rgba(158, 42, 43, 0.3)',
                borderRadius: 'var(--radius-sm)',
                color: '#7F1D1D',
                fontSize: '0.84rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {!hasAdminAccount ? (
            <form onSubmit={handleInitialSetup} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--color-charcoal-light)' }}>
                No administrator profile has been created on this browser yet. Create your
                administrator account to access product management, order verification, and store
                settings.
              </p>

              <div>
                <label htmlFor="adm-setup-name" style={labelStyle}>Administrator Name *</label>
                <input id="adm-setup-name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Aarha Coordinator" style={inputStyle} />
              </div>

              <div>
                <label htmlFor="adm-setup-email" style={labelStyle}>Administrator Email *</label>
                <input id="adm-setup-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@aarhajewels.com" style={inputStyle} />
              </div>

              <div>
                <label htmlFor="adm-setup-pass" style={labelStyle}>Create Password * (min. 8 characters)</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="adm-setup-pass"
                    type={showPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: '2.75rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    style={{ position: 'absolute', right: '0.6rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-charcoal-light)' }}
                  >
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="adm-setup-confirm" style={labelStyle}>Confirm Password *</label>
                <input
                  id="adm-setup-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ justifyContent: 'center' }}>
                <UserPlus size={16} />
                <span>{isSubmitting ? 'Creating Admin...' : 'Initialize Local Admin Portal'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label htmlFor="adm-login-email" style={labelStyle}>Administrator Email *</label>
                <input id="adm-login-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@aarhajewels.com" style={inputStyle} />
              </div>

              <div>
                <label htmlFor="adm-login-pass" style={labelStyle}>Password *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="adm-login-pass"
                    type={showPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: '2.75rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    style={{ position: 'absolute', right: '0.6rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-charcoal-light)' }}
                  >
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ justifyContent: 'center' }}>
                <Lock size={16} />
                <span>{isSubmitting ? 'Authenticating...' : 'Sign In to Admin Portal'}</span>
              </button>
            </form>
          )}

          <p style={{ marginTop: '1.25rem', paddingTop: '0.9rem', borderTop: '1px solid var(--color-border)', fontSize: '0.72rem', lineHeight: 1.5, color: 'var(--color-muted)', textAlign: 'center' }}>
            Local Phase 1 role guard: production deployments will enforce Supabase Auth + RLS
            administrator claims server-side.
          </p>
        </div>
      </div>
    </div>
  );
};
