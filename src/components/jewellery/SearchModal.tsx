import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { FEATURED_COLLECTIONS } from '../../data/aarhaJewelsData';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    setActiveProductModal,
    activeProducts,
    setSelectedCategoryFilter,
    navigateTo,
  } = useAarhaJewels();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(modalRef, isSearchOpen);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return activeProducts;
    const q = query.toLowerCase();
    return activeProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
        (p.material && p.material.toLowerCase().includes(q)) ||
        ((p.stoneDetail || p.gemstone || '').toLowerCase().includes(q))
    );
  }, [query, activeProducts]);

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
      aria-label="Search Aarha Jewels handmade creations"
      className="modal-overlay"
      style={{ alignItems: 'flex-start', paddingTop: '64px', zIndex: 1000 }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsSearchOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '640px',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '80svh',
          overflow: 'hidden',
        }}
      >
        {/* Search Input */}
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <Search size={18} style={{ color: 'var(--color-teal)' }} aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Search handmade stone-bead creations
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search necklaces, bracelets, stone beads, earrings..."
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
              type="button"
              onClick={() => setQuery('')}
              style={{ fontSize: '11.5px', color: 'var(--color-charcoal-subtle)', padding: '4px 8px' }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            style={{ padding: '4px', color: 'var(--color-charcoal-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Suggestions */}
        {!query && (
          <div
            style={{
              padding: '10px 18px',
              backgroundColor: 'var(--color-beige)',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              overflowX: 'auto',
              fontSize: '12px',
            }}
          >
            <span style={{ color: 'var(--color-charcoal-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
              <Sparkles size={12} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" /> Suggested:
            </span>
            {['Stone', 'Necklace', 'Bracelet', 'Earrings', 'Ring'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                style={{
                  padding: '4px 10px',
                  backgroundColor: 'var(--color-ivory-pure)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '9999px',
                  color: 'var(--color-teal-deep)',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px' }}>
          <div style={{ marginBottom: '22px' }}>
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '10px',
              }}
            >
              Handmade Creations ({filteredProducts.length})
            </span>

            {filteredProducts.length === 0 ? (
              <p style={{ fontSize: '13.5px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic' }}>
                No creations matching “{query}”.
              </p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setActiveProductModal(product);
                      setIsSearchOpen(false);
                    }}
                    style={{
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        backgroundColor: 'var(--color-beige)',
                        flexShrink: 0,
                      }}
                    >
                      <img src={product.primaryImage} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '14.5px', fontWeight: 600, color: 'var(--color-teal-deep)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {product.name}
                      </div>
                      <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', display: 'block' }}>
                        {product.subcategory}
                      </span>
                      <span className="tabular-nums" style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-teal)' }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--color-charcoal-subtle)',
                display: 'block',
                marginBottom: '10px',
              }}
            >
              Categories ({filteredCollections.length})
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
              {filteredCollections.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategoryFilter(col.categoryKey);
                    setIsSearchOpen(false);
                    navigateTo({ view: 'shop' });
                  }}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 600, color: 'var(--color-teal-deep)' }}>
                      {col.title}
                    </div>
                    <span style={{ fontSize: '11.5px', color: 'var(--color-charcoal-muted)' }}>{col.tagline}</span>
                  </div>
                  <ArrowRight size={14} style={{ color: 'var(--color-charcoal-subtle)' }} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
