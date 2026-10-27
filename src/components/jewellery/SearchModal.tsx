import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { DEMO_PRODUCTS, FEATURED_COLLECTIONS } from '../../data/aarhaJewelsData';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setActiveProductModal, products } = useAarhaJewels();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
        (p.material && p.material.toLowerCase().includes(q)) ||
        (p.gemstone && p.gemstone.toLowerCase().includes(q))
    );
  }, [query, products]);

  const filteredCollections = useMemo(() => {
    if (!query.trim()) return FEATURED_COLLECTIONS;
    const q = query.toLowerCase();
    return FEATURED_COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Aarha Jewels Handmade Creations"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '80px',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(31, 29, 29, 0.55)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={() => setIsSearchOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '640px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1001,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '80vh',
        }}
      >
        {/* Search Input Bar */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <Search size={18} style={{ color: 'var(--color-burgundy)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stone necklaces, earrings, rings, bracelets..."
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '15px',
              color: 'var(--color-charcoal)',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', padding: '4px 8px' }}
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            style={{
              padding: '4px',
              color: 'var(--color-charcoal-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Suggestions Bar */}
        {!query && (
          <div
            style={{
              padding: '10px 20px',
              backgroundColor: 'var(--color-beige)',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              overflowX: 'auto',
              fontSize: '12px',
            }}
          >
            <span style={{ color: 'var(--color-charcoal-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={12} style={{ color: 'var(--color-gold-dark)' }} /> Suggested:
            </span>
            {['Stone Rings', 'Stone Necklaces', 'Drop Earrings', 'Articulated Bangles'].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                style={{
                  padding: '4px 10px',
                  backgroundColor: 'var(--color-ivory-pure)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '9999px',
                  color: 'var(--color-burgundy-dark)',
                  fontSize: '11px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Results Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {/* Products Section */}
          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '12px',
              }}
            >
              Handmade Creations ({filteredProducts.length})
            </span>

            {filteredProducts.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: '8px 0' }}>
                No creations matching "{query}".
              </p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      setActiveProductModal(product);
                      setIsSearchOpen(false);
                    }}
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      transition: 'border-color 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-burgundy)')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                  >
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        backgroundColor: 'var(--color-beige)',
                        flexShrink: 0,
                      }}
                    >
                      <img src={product.primaryImage} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '13px', fontWeight: 600, color: 'var(--color-burgundy-dark)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {product.name}
                      </h4>
                      <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', display: 'block', margin: '2px 0' }}>
                        {product.material}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                        {product.formattedPrice}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Collections Section */}
          <div>
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '12px',
              }}
            >
              Handmade Categories ({filteredCollections.length})
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
              {filteredCollections.map((col) => (
                <a
                  key={col.id}
                  href="#collections"
                  onClick={() => setIsSearchOpen(false)}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                    transition: 'border-color 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                >
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', fontWeight: 600, color: 'var(--color-burgundy-dark)', margin: 0 }}>
                      {col.title}
                    </h4>
                    <span style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>{col.tagline}</span>
                  </div>
                  <ArrowRight size={14} style={{ color: 'var(--color-charcoal-subtle)' }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
