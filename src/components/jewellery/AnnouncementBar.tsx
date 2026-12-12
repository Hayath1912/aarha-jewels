import React from 'react';
import { Sparkles } from 'lucide-react';
import { ANNOUNCEMENT_TEXT } from '../../data/aarhaJewelsData';

export const AnnouncementBar: React.FC = () => {
  return (
    <aside
      aria-label="Initiative announcement"
      style={{
        backgroundColor: 'var(--color-teal-dark)',
        color: 'var(--color-ivory)',
        fontSize: '11px',
        letterSpacing: '0.04em',
        padding: '5px 14px',
        textAlign: 'center',
        borderBottom: '1px solid rgba(214, 179, 106, 0.28)',
        position: 'relative',
        zIndex: 50,
        minHeight: 'var(--announcement-bar-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontWeight: 500,
          lineHeight: 1.35,
        }}
      >
        <Sparkles size={11} style={{ color: 'var(--color-gold)', flexShrink: 0 }} aria-hidden="true" />
        <span>{ANNOUNCEMENT_TEXT}</span>
      </div>
    </aside>
  );
};
