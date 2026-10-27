import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { CheckCircle2, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useAarhaJewels();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1100,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '380px',
        width: 'calc(100% - 48px)',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-slide-up"
          role="status"
          style={{
            pointerEvents: 'auto',
            backgroundColor: 'var(--color-ivory-pure)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-modal)',
            padding: '14px 16px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
          }}
        >
          <div style={{ flexShrink: 0, marginTop: '2px' }}>
            {toast.type === 'success' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--color-gold-dark)' }} />
            ) : (
              <Info size={16} style={{ color: 'var(--color-burgundy)' }} />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h4
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--color-burgundy-dark)',
                margin: '0 0 2px',
              }}
            >
              {toast.title}
            </h4>
            <p
              style={{
                fontSize: '12px',
                color: 'var(--color-charcoal-muted)',
                margin: 0,
                lineHeight: 1.4,
              }}
            >
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            style={{
              padding: '2px',
              color: 'var(--color-charcoal-subtle)',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
