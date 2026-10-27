import React, { useState, useMemo } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { JewelleryProduct } from '../../types/jewellery';
import { Search, SlidersHorizontal, Eye, ShoppingBag, Sparkles, Check, AlertCircle } from 'lucide-react';

interface ShopCatalogueProps {
  embeddedInHome?: boolean;
}

export const ShopCatalogue: React.FC<ShopCatalogueProps> = ({ embeddedInHome = false }) => {
  const {
    products,
    setActiveProductModal,
    addToCart,
    cartItems,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
  } = useAarhaJewels();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'stock'>('featured');

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'necklaces', label: 'Necklaces & Strands' },
    { id: 'bracelets', label: 'Bracelets & Beaded Bands' },
    { id: 'earrings', label: 'Earrings & Drops' },
    { id: 'rings', label: 'Rings & Handcrafted Bands' },
  ];

  // Derive available subcategories based on chosen category
  const availableSubcategories = useMemo(() => {
    let prods = products;
    if (selectedCategoryFilter !== 'all') {
      prods = prods.filter((p) => p.category === selectedCategoryFilter);
    }
    const subs = Array.from(new Set(prods.map((p) => p.subcategory).filter(Boolean)));
    return subs;
  }, [products, selectedCategoryFilter]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategoryFilter !== 'all' && p.category !== selectedCategoryFilter) {
          return false;
        }
        // Subcategory filter
        if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) {
          return false;
        }
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchSub = p.subcategory.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchMat = (p.material || '').toLowerCase().includes(q);
          const matchGem = (p.gemstone || '').toLowerCase().includes(q);
          if (!matchName && !matchSub && !matchDesc && !matchMat && !matchGem) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'stock') return b.quantity - a.quantity;
        // Default featured
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
  }, [products, selectedCategoryFilter, selectedSubcategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategoryFilter('all');
    setSelectedSubcategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section
      id="shop"
      style={{
        padding: embeddedInHome ? 'clamp(60px, 8vw, 100px) 24px' : '48px 24px 96px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Heading */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
            <Sparkles size={12} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
            Handmade Bead Jewellery & Crafts
          </span>
          <h2 className="section-heading" style={{ marginBottom: '16px' }}>
            Explore Our Handmade Creations
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '640px',
              lineHeight: 1.6,
            }}
          >
            Discover necklaces, bracelets, and other handmade accessories, each featuring its own combination of colours, beads, and patterns.
          </p>
          <div
            style={{
              marginTop: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--color-beige)',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '11px',
              color: 'var(--color-gold-dark)',
              fontWeight: 600,
            }}
          >
            <span>*Demonstration Catalogue: Live local data managed via Atelier Admin</span>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div
          style={{
            backgroundColor: 'var(--color-ivory-pure)',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            padding: '20px 24px',
            marginBottom: '36px',
            boxShadow: 'var(--shadow-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Top Row: Search and Sort */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {/* Search Input */}
            <div
              style={{
                position: 'relative',
                flex: '1 1 280px',
                maxWidth: '440px',
              }}
            >
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-charcoal-subtle)',
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by stone bead, craft material, or style..."
                aria-label="Search jewellery catalogue"
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 38px',
                  borderRadius: '9999px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-beige)',
                  fontSize: '13px',
                  color: 'var(--color-charcoal)',
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = 'var(--color-gold)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '11px',
                    color: 'var(--color-charcoal-subtle)',
                    padding: '2px 6px',
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Subcategory & Sort Selector */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              {/* Subcategory Dropdown */}
              {availableSubcategories.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <label htmlFor="subcat-select" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-charcoal-subtle)', textTransform: 'uppercase' }}>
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
                      fontSize: '12px',
                      color: 'var(--color-charcoal)',
                      cursor: 'pointer',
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

              {/* Sort Dropdown */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SlidersHorizontal size={14} style={{ color: 'var(--color-charcoal-subtle)' }} />
                <label htmlFor="sort-select" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-charcoal-subtle)', textTransform: 'uppercase' }}>
                  Sort:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '12px',
                    color: 'var(--color-charcoal)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="stock">Availability First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bottom Row: Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              borderTop: '1px solid var(--color-border)',
              paddingTop: '16px',
            }}
          >
            {categories.map((cat) => {
              const isActive = selectedCategoryFilter === cat.id;
              const count =
                cat.id === 'all'
                  ? products.length
                  : products.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategoryFilter(cat.id);
                    setSelectedSubcategory('all');
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: '1px solid',
                    borderColor: isActive ? 'var(--color-burgundy)' : 'var(--color-border)',
                    backgroundColor: isActive ? 'var(--color-burgundy)' : 'transparent',
                    color: isActive ? 'var(--color-ivory)' : 'var(--color-charcoal)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span>{cat.label}</span>
                  <span
                    style={{
                      fontSize: '10px',
                      padding: '2px 6px',
                      borderRadius: '9999px',
                      backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'var(--color-beige)',
                      color: isActive ? 'var(--color-ivory)' : 'var(--color-charcoal-muted)',
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 24px',
              backgroundColor: 'var(--color-ivory-pure)',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
            }}
          >
            <AlertCircle size={44} style={{ color: 'var(--color-gold)', margin: '0 auto 16px', opacity: 0.8 }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-burgundy-dark)', marginBottom: '8px' }}>
              No Creations Match Your Selection
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--color-charcoal-muted)', maxWidth: '420px', margin: '0 auto 24px' }}>
              We could not find any handmade creations matching your current filters. Try selecting another style or clearing filters.
            </p>
            <button onClick={resetFilters} className="btn-secondary" style={{ padding: '10px 24px' }}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
              gap: '28px',
            }}
          >
            {filteredProducts.map((product) => {
              const inCart = cartItems.some((ci) => ci.product.id === product.id);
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
                    transition: 'transform 0.3s var(--ease-apple), box-shadow 0.3s var(--ease-apple)',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  }}
                >
                  {/* Image Container with Quick View Action */}
                  <div
                    onClick={() => setActiveProductModal(product)}
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '1 / 1',
                      backgroundColor: 'var(--color-beige)',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.5s var(--ease-apple)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                      loading="lazy"
                    />

                    {/* Stock Status Badge */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <span
                        style={{
                          backgroundColor: 'rgba(250, 248, 245, 0.94)',
                          backdropFilter: 'blur(8px)',
                          color: 'var(--color-burgundy-dark)',
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          padding: '3px 8px',
                          borderRadius: '9999px',
                          border: '1px solid rgba(197, 168, 128, 0.3)',
                        }}
                      >
                        Demo Creation
                      </span>

                      {isOutOfStock ? (
                        <span
                          style={{
                            backgroundColor: 'rgba(220, 38, 38, 0.9)',
                            color: '#ffffff',
                            fontSize: '9px',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '2px 8px',
                            borderRadius: '9999px',
                          }}
                        >
                          Allocated
                        </span>
                      ) : isLowStock ? (
                        <span
                          style={{
                            backgroundColor: 'rgba(217, 119, 6, 0.9)',
                            color: '#ffffff',
                            fontSize: '9px',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '2px 8px',
                            borderRadius: '9999px',
                          }}
                        >
                          Only {product.quantity} Left
                        </span>
                      ) : (
                        <span
                          style={{
                            backgroundColor: 'rgba(34, 197, 94, 0.85)',
                            color: '#ffffff',
                            fontSize: '9px',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '2px 8px',
                            borderRadius: '9999px',
                          }}
                        >
                          In Stock ({product.quantity})
                        </span>
                      )}
                    </div>

                    {/* Quick View Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProductModal(product);
                      }}
                      aria-label={`Quick view ${product.name}`}
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        right: '12px',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(250, 248, 245, 0.94)',
                        backdropFilter: 'blur(8px)',
                        color: 'var(--color-burgundy-dark)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                        transition: 'background-color 0.15s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-gold-light)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(250, 248, 245, 0.94)')}
                    >
                      <Eye size={16} />
                    </button>
                  </div>

                  {/* Details Section */}
                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Category & Subcategory Tags */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          color: 'var(--color-gold-dark)',
                        }}
                      >
                        {product.subcategory || product.category}
                      </span>
                      {product.karatage && (
                        <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                          {product.karatage}
                        </span>
                      )}
                    </div>

                    {/* Product Name */}
                    <h3
                      onClick={() => setActiveProductModal(product)}
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '18px',
                        fontWeight: 600,
                        color: 'var(--color-burgundy-dark)',
                        lineHeight: 1.3,
                        margin: '0 0 6px',
                        cursor: 'pointer',
                      }}
                    >
                      {product.name}
                    </h3>

                    {/* Size & Spec Detail */}
                    <p
                      style={{
                        fontSize: '12px',
                        color: 'var(--color-charcoal-muted)',
                        lineHeight: 1.5,
                        margin: '0 0 16px',
                        flex: 1,
                      }}
                    >
                      Size: {product.size}
                      {product.gemstone && ` • ${product.gemstone}`}
                    </p>

                    {/* Price & Action Button */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '14px',
                        borderTop: '1px solid var(--color-border)',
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
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '20px',
                            fontWeight: 700,
                            color: 'var(--color-burgundy-dark)',
                          }}
                        >
                          {product.formattedPrice || `₹${product.price.toLocaleString('en-IN')}`}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(product, 1)}
                        disabled={isOutOfStock}
                        aria-label={`Add ${product.name} to shopping bag`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '9px 16px',
                          borderRadius: '9999px',
                          backgroundColor: isOutOfStock
                            ? 'var(--color-beige)'
                            : inCart
                            ? 'var(--color-burgundy-light)'
                            : 'var(--color-burgundy)',
                          color: isOutOfStock ? 'var(--color-charcoal-subtle)' : 'var(--color-ivory)',
                          fontSize: '11px',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          border: 'none',
                          cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {inCart ? (
                          <>
                            <Check size={13} style={{ color: 'var(--color-gold-light)' }} />
                            <span>In Bag</span>
                          </>
                        ) : isOutOfStock ? (
                          <span>Allocated</span>
                        ) : (
                          <>
                            <ShoppingBag size={13} style={{ color: 'var(--color-gold-light)' }} />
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
      </div>
    </section>
  );
};
