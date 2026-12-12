import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { Plus, Eye, Sparkles, Check, ShoppingBag } from 'lucide-react';

export const FeaturedProducts: React.FC = () => {
  const { setActiveProductModal, addToCart, cartItems, products } = useAarhaJewels();

  // Pick first 4 featured or available items
  const displayProducts = products.slice(0, 4);

  return (
    <section
      id="products"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 24px',
        backgroundColor: 'var(--color-ivory)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: 'clamp(36px, 5vw, 56px)',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '12px' }}>
            <Sparkles size={12} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
            Handcrafted Stone Creations
          </span>
          <h2 className="section-heading" style={{ marginBottom: '16px' }}>
            Featured Handmade Creations
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '600px',
              lineHeight: 1.6,
            }}
          >
            Handmade stone jewellery and craft pieces shaped with patience and care. Each creation reflects creative exploration, personal expression, and social purpose.
          </p>
        </div>

        {/* 4 Product Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
          }}
        >
          {displayProducts.map((product) => {
            const inCart = cartItems.some((ci) => ci.product.id === product.id);
            const isOutOfStock = product.quantity <= 0;
            const isLowStock = product.quantity > 0 && product.quantity <= 3;

            return (
              <div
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
                {/* Image Area with Quick View Action */}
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

                  {/* Demonstration & Stock Badges */}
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
                      <span style={{ backgroundColor: '#dc2626', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '9999px' }}>
                        Allocated
                      </span>
                    ) : isLowStock ? (
                      <span style={{ backgroundColor: '#d97706', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '9999px' }}>
                        Only {product.quantity} Left
                      </span>
                    ) : null}
                  </div>

                  {/* Quick View Button on Hover */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProductModal(product);
                    }}
                    aria-label={`Quick view details for ${product.name}`}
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
                  {/* Category & Material Tag */}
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
                    <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                      {product.karatage || '18K'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => setActiveProductModal(product)}
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '19px',
                      fontWeight: 600,
                      color: 'var(--color-burgundy-dark)',
                      lineHeight: 1.3,
                      margin: '0 0 4px',
                      cursor: 'pointer',
                    }}
                  >
                    {product.name}
                  </h3>

                  {/* Subtitle / Gemstone info */}
                  <p
                    style={{
                      fontSize: '12px',
                      color: 'var(--color-charcoal-muted)',
                      lineHeight: 1.5,
                      margin: '0 0 16px',
                      flex: 1,
                    }}
                  >
                    {product.material} • {product.gemstone}
                  </p>

                  {/* Price & Action Row */}
                  <div
                    style={{
                      paddingTop: '16px',
                      borderTop: '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: 'auto',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)', display: 'block' }}>
                        Indicative Price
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

                    {/* Add to Bag Button */}
                    <button
                      onClick={() => addToCart(product, 1)}
                      disabled={isOutOfStock}
                      aria-label={`Add ${product.name} to shopping bag`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 18px',
                        borderRadius: '9999px',
                        backgroundColor: isOutOfStock
                          ? 'var(--color-beige)'
                          : inCart
                          ? 'var(--color-beige-dark)'
                          : 'var(--color-burgundy)',
                        color: isOutOfStock
                          ? 'var(--color-charcoal-subtle)'
                          : inCart
                          ? 'var(--color-burgundy-dark)'
                          : 'var(--color-ivory)',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                        boxShadow: inCart || isOutOfStock ? 'none' : '0 2px 8px rgba(0, 128, 128, 0.16)',
                        transition: 'background-color 0.15s ease, transform 0.1s ease',
                      }}
                    >
                      {inCart ? (
                        <>
                          <Check size={14} style={{ color: 'var(--color-burgundy)' }} />
                          <span>In Bag</span>
                        </>
                      ) : isOutOfStock ? (
                        <span>Allocated</span>
                      ) : (
                        <>
                          <Plus size={14} style={{ color: 'var(--color-gold-light)' }} />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer Note */}
        <p
          style={{
            fontSize: '12px',
            color: 'var(--color-charcoal-subtle)',
            textAlign: 'center',
            marginTop: '32px',
            fontStyle: 'italic',
          }}
        >
          * Demonstrative catalogue showcase. Each piece is handmade using colourful stone beads, small stone pieces, cords, and craft materials through our community initiative. Prices and stock quantities are indicative and subject to final client confirmation.
        </p>
      </div>
    </section>
  );
};
