import React, { useState, useMemo } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { getCartItemKey } from '../../services/orderLifecycle';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Search, SlidersHorizontal, Eye, ShoppingBag, Sparkles, Check, AlertCircle, ArrowRight } from 'lucide-react';

interface ShopCatalogueProps {
  embeddedInHome?: boolean;
}

export const ShopCatalogue: React.FC<ShopCatalogueProps> = ({ embeddedInHome = false }) => {
  const {
    activeProducts,
    setActiveProductModal,
    navigateTo,
    addToCart,
    cartItems,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
  } = useAarhaJewels();

  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'stock'>('featured');

  const categories = [
    { id: 'all', label: 'All Creations' },
    { id: 'necklaces', label: 'Necklaces' },
    { id: 'bracelets', label: 'Bracelets' },
    { id: 'earrings', label: 'Earrings' },
    { id: 'rings', label: 'Rings' },
    { id: 'craft-accessories', label: 'Craft Accessories' },
  ];

  const availableSubcategories = useMemo(() => {
    let prods = activeProducts;
    if (selectedCategoryFilter !== 'all') {
      prods = prods.filter((p) => p.category === selectedCategoryFilter);
    }
    return Array.from(new Set(prods.map((p) => p.subcategory).filter(Boolean)));
  }, [activeProducts, selectedCategoryFilter]);

  const filteredProducts = useMemo(() => {
    return activeProducts
      .filter((p) => {
        if (selectedCategoryFilter !== 'all' && p.category !== selectedCategoryFilter) return false;
        if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.material || '').toLowerCase().includes(q) ||
            (p.stoneDetail || p.gemstone || '').toLowerCase().includes(q) ||
            (p.sku || '').toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'stock') return b.quantity - a.quantity;
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
  }, [activeProducts, selectedCategoryFilter, selectedSubcategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategoryFilter('all');
    setSelectedSubcategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section
      id="shop"
      ref={ref}
      className={embeddedInHome ? `reveal-pending ${isVisible ? 'reveal-visible' : ''}` : ''}
      style={{
        padding: embeddedInHome
          ? 'clamp(56px, 7vw, 96px) var(--content-padding-x)'
          : 'clamp(32px, 5vw, 56px) var(--content-padding-x) 84px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '36px',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '10px' }}>
            <Sparkles size={12} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
            Handmade Stone-Bead Jewellery &amp; Crafts
          </span>

          {embeddedInHome ? (
            <h2 className="section-heading" style={{ marginBottom: '14px' }}>
              Explore Our Handmade Creations
            </h2>
          ) : (
            <h1 className="display-hero" style={{ marginBottom: '14px', fontSize: 'clamp(30px, 4.5vw, 48px)' }}>
              Handmade Craft Catalogue
            </h1>
          )}

          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '620px',
              lineHeight: 1.65,
            }}
          >
            Discover handmade necklaces, bracelets, earrings, rings, and craft accessories—each assembled by hand with its own colour and bead pattern.
          </p>

          <div
            style={{
              marginTop: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--color-beige)',
              padding: '5px 14px',
              borderRadius: '9999px',
              border: '1px solid var(--color-border-gold)',
              fontSize: '11.5px',
              color: 'var(--color-gold-dark)',
              fontWeight: 600,
            }}
          >
            <span>Sample Preview Catalogue — Final client product catalogue, photos &amp; pricing pending</span>
          </div>
        </div>

        {/* Filter & Sort Panel */}
        <div
          style={{
            backgroundColor: 'var(--color-ivory-pure)',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            padding: '18px 20px',
            marginBottom: '32px',
            boxShadow: 'var(--shadow-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '440px' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-charcoal-subtle)',
                  pointerEvents: 'none',
                }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by piece name, bead colour, material, or SKU..."
                aria-label="Search handmade creations"
                style={{
                  width: '100%',
                  padding: '10px 36px 10px 40px',
                  borderRadius: '9999px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                  fontSize: '13.5px',
                  color: 'var(--color-charcoal)',
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '12px',
                    color: 'var(--color-charcoal-subtle)',
                    padding: '4px',
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              {availableSubcategories.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <label
                    htmlFor="subcat-select"
                    style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-charcoal-subtle)', textTransform: 'uppercase' }}
                  >
                    Style:
                  </label>
                  <select
                    id="subcat-select"
                    value={selectedSubcategory}
                    onChange={(e) => setSelectedSubcategory(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-ivory)',
                      fontSize: '13px',
                      color: 'var(--color-charcoal)',
                    }}
                  >
                    <option value="all">All Styles</option>
                    {availableSubcategories.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SlidersHorizontal size={14} style={{ color: 'var(--color-charcoal-subtle)' }} aria-hidden="true" />
                <label
                  htmlFor="sort-select"
                  style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-charcoal-subtle)', textTransform: 'uppercase' }}
                >
                  Sort:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '13px',
                    color: 'var(--color-charcoal)',
                  }}
                >
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="stock">Availability First</option>
                </select>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              borderTop: '1px solid var(--color-border)',
              paddingTop: '14px',
            }}
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((cat) => {
              const isActive = selectedCategoryFilter === cat.id;
              const count =
                cat.id === 'all'
                  ? activeProducts.length
                  : activeProducts.filter((p) => p.category === cat.id).length;

              if (cat.id !== 'all' && count === 0) return null;

              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedCategoryFilter(cat.id);
                    setSelectedSubcategory('all');
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    border: '1px solid',
                    borderColor: isActive ? 'var(--color-teal)' : 'var(--color-border)',
                    backgroundColor: isActive ? 'var(--color-teal)' : 'transparent',
                    color: isActive ? 'var(--color-ivory-pure)' : 'var(--color-charcoal)',
                    transition: 'background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease',
                  }}
                >
                  <span>{cat.label}</span>
                  <span
                    className="tabular-nums"
                    style={{
                      fontSize: '10.5px',
                      padding: '1px 6px',
                      borderRadius: '9999px',
                      backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : 'var(--color-beige)',
                      color: isActive ? 'var(--color-ivory-pure)' : 'var(--color-charcoal-muted)',
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div
            role="status"
            style={{
              textAlign: 'center',
              padding: '64px 24px',
              backgroundColor: 'var(--color-ivory-pure)',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
            }}
          >
            <AlertCircle size={40} style={{ color: 'var(--color-gold-dark)', margin: '0 auto 14px' }} aria-hidden="true" />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-teal-deep)', marginBottom: '8px' }}>
              No Creations Match Your Selection
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--color-charcoal-muted)', maxWidth: '420px', margin: '0 auto 22px' }}>
              Try selecting another category or clearing your search filters.
            </p>
            <button type="button" onClick={resetFilters} className="btn-secondary">
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredProducts.map((product) => {
              const targetKey = getCartItemKey(product.id, product.size);
              const inCart = cartItems.some(
                (ci) =>
                  getCartItemKey(ci.product.id, ci.selectedSize || ci.product.size) === targetKey ||
                  ci.product.id === product.id
              );
              const isOutOfStock = product.quantity <= 0;
              const isLowStock = product.quantity > 0 && product.quantity <= 3;

              return (
                <article
                  key={product.id}
                  className="interactive-card"
                  style={{
                    backgroundColor: 'var(--color-ivory-pure)',
                    borderRadius: '16px',
                    border: '1px solid var(--color-border)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: 'var(--shadow-subtle)',
                    position: 'relative',
                  }}
                >
                  {/* Product Photo — ZERO colour filters applied */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '1 / 1',
                      backgroundColor: 'var(--color-beige)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProductModal(product)}
                      aria-label={`View details for ${product.name}`}
                      style={{ width: '100%', height: '100%', display: 'block', padding: 0 }}
                    >
                      <img
                        src={product.primaryImage}
                        alt={product.name}
                        width={480}
                        height={480}
                        className="card-image-zoom"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>

                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        pointerEvents: 'none',
                      }}
                    >
                      {isOutOfStock ? (
                        <span
                          style={{
                            backgroundColor: '#b91c1c',
                            color: '#ffffff',
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            padding: '3px 9px',
                            borderRadius: '9999px',
                          }}
                        >
                          Out of Stock
                        </span>
                      ) : isLowStock ? (
                        <span
                          style={{
                            backgroundColor: '#b45309',
                            color: '#ffffff',
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            padding: '3px 9px',
                            borderRadius: '9999px',
                          }}
                        >
                          Only {product.quantity} Left
                        </span>
                      ) : (
                        <span
                          style={{
                            backgroundColor: 'rgba(0, 95, 95, 0.9)',
                            color: '#ffffff',
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            padding: '3px 9px',
                            borderRadius: '9999px',
                          }}
                        >
                          In Stock ({product.quantity})
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProductModal(product)}
                      aria-label={`Quick view ${product.name}`}
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        right: '12px',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(248, 245, 239, 0.94)',
                        backdropFilter: 'blur(8px)',
                        color: 'var(--color-teal-deep)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid var(--color-border-gold)',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                      }}
                    >
                      <Eye size={16} />
                    </button>
                  </div>

                  {/* Card Details */}
                  <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', gap: '8px' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.09em',
                          color: 'var(--color-gold-dark)',
                        }}
                      >
                        {product.subcategory || product.category}
                      </span>
                      {product.sku && (
                        <span style={{ fontSize: '10.5px', color: 'var(--color-charcoal-subtle)' }}>
                          {product.sku}
                        </span>
                      )}
                    </div>

                    <h3 style={{ margin: '0 0 6px', lineHeight: 1.3 }}>
                      <button
                        type="button"
                        onClick={() => navigateTo({ view: 'product', productId: product.id })}
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '19px',
                          fontWeight: 600,
                          color: 'var(--color-teal-deep)',
                          textAlign: 'left',
                          padding: 0,
                        }}
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p
                      style={{
                        fontSize: '12.5px',
                        color: 'var(--color-charcoal-muted)',
                        lineHeight: 1.55,
                        margin: '0 0 14px',
                        flex: 1,
                      }}
                    >
                      {product.size}
                      {product.material ? ` • ${product.material}` : ''}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '12px',
                        borderTop: '1px solid var(--color-border)',
                        gap: '10px',
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: 'var(--color-charcoal-subtle)',
                            display: 'block',
                          }}
                        >
                          Price
                        </span>
                        <span
                          className="tabular-nums"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '21px',
                            fontWeight: 700,
                            color: 'var(--color-teal-deep)',
                          }}
                        >
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(product, 1, product.size)}
                        disabled={isOutOfStock}
                        aria-label={`Add ${product.name} to shopping bag`}
                        className="btn-primary"
                        style={{
                          padding: '9px 15px',
                          fontSize: '11px',
                          backgroundColor: isOutOfStock
                            ? 'var(--color-beige)'
                            : inCart
                            ? 'var(--color-teal-deep)'
                            : 'var(--color-teal)',
                          borderColor: isOutOfStock ? 'var(--color-border)' : 'var(--color-teal)',
                          color: isOutOfStock ? 'var(--color-charcoal-subtle)' : 'var(--color-ivory-pure)',
                        }}
                      >
                        {inCart ? (
                          <>
                            <Check size={13} style={{ color: 'var(--color-gold-light)' }} aria-hidden="true" />
                            <span>In Bag</span>
                          </>
                        ) : isOutOfStock ? (
                          <span>Sold Out</span>
                        ) : (
                          <>
                            <ShoppingBag size={13} style={{ color: 'var(--color-gold-light)' }} aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {embeddedInHome && (
          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              type="button"
              onClick={() => navigateTo({ view: 'shop' })}
              className="btn-secondary"
            >
              <span>Open Dedicated Catalogue Page</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
