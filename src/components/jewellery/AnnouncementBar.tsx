import React from 'react';
import { Sparkles } from 'lucide-react';
import { ANNOUNCEMENT_TEXT } from '../../data/aarhaJewelsData';

export const AnnouncementBar: React.FC = () => {
  return (
    <aside
      aria-label="Announcement"
      style={{
        backgroundColor: 'var(--color-burgundy-dark)',
        color: 'var(--color-ivory)',
        fontSize: '11px',
        letterSpacing: '0.06em',
        padding: '8px 16px',
        textAlign: 'center',
        borderBottom: '1px solid rgba(197, 168, 128, 0.2)',
        position: 'relative',
        zIndex: 50,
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
          fontWeight: 400,
        }}
      >
        <Sparkles size={11} style={{ color: 'var(--color-gold)', flexShrink: 0 }} aria-hidden="true" />
        <span>{ANNOUNCEMENT_TEXT}</span>
      </div>
    </aside>
  );
};
