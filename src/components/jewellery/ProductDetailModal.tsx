import React, { useState } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import {
  X,
  Sparkles,
  Shield,
  ShoppingBag,
  Ruler,
  MessageCircle,
  Truck,
  Check,
  AlertTriangle,
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    activeProductModal,
    setActiveProductModal,
    addToCart,
    openWhatsAppModal,
    products,
  } = useAarhaJewels();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [qty, setQty] = useState<number>(1);

  if (!activeProductModal) return null;

  // Retrieve latest product data from context to get real-time stock
  const liveProduct = products.find((p) => p.id === activeProductModal.id) || activeProductModal;

  const currentImage = selectedImage || liveProduct.primaryImage;
  const isOutOfStock = liveProduct.quantity <= 0;
  const isLowStock = liveProduct.quantity > 0 && liveProduct.quantity <= 3;

  // Available size options
  const sizeOptions =
    liveProduct.availableSizes && liveProduct.availableSizes.length > 0
      ? liveProduct.availableSizes
      : [liveProduct.size || 'Standard Size'];

  const activeSize = selectedSize || sizeOptions[0];

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(liveProduct, qty, activeSize);
    setActiveProductModal(null);
  };

  const handleWhatsAppInquiry = () => {
    setActiveProductModal(null);
    openWhatsAppModal({
      type: 'sizing',
      title: liveProduct.name,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(31, 29, 29, 0.65)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={() => setActiveProductModal(null)}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '920px',
          backgroundColor: 'var(--color-ivory-pure)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-modal)',
          zIndex: 1001,
          overflowY: 'auto',
          maxHeight: '92vh',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setActiveProductModal(null)}
          aria-label="Close product view"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(250, 248, 245, 0.94)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-charcoal-muted)',
            boxShadow: 'var(--shadow-subtle)',
          }}
        >
          <X size={16} />
        </button>

        {/* Left Side: Photography Gallery */}
        <div
          style={{
            backgroundColor: 'var(--color-beige)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '1px solid var(--color-border)',
          }}
        >
          {/* Main Visual */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '1 / 1',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: 'var(--color-ivory-pure)',
              border: '1px solid var(--color-border)',
              marginBottom: '16px',
            }}
          >
            <img
              src={currentImage}
              alt={liveProduct.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Badges */}
            <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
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
                Handmade Creation
              </span>

              {isOutOfStock ? (
                <span style={{ backgroundColor: '#dc2626', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '9999px' }}>
                  Unavailable
                </span>
              ) : isLowStock ? (
                <span style={{ backgroundColor: '#d97706', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '9999px' }}>
                  Only {liveProduct.quantity} Left
                </span>
              ) : (
                <span style={{ backgroundColor: '#15803d', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '9999px' }}>
                  In Stock ({liveProduct.quantity})
                </span>
              )}
            </div>
          </div>

          {/* Alternate View Switchers */}
          {liveProduct.secondaryImage && (
            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
              <button
                onClick={() => setSelectedImage(liveProduct.primaryImage)}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '2px solid',
                  borderColor: currentImage === liveProduct.primaryImage ? 'var(--color-burgundy)' : 'var(--color-border)',
                  padding: 0,
                  backgroundColor: 'transparent',
                }}
              >
                <img src={liveProduct.primaryImage} alt="Angle 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>

              <button
                onClick={() => setSelectedImage(liveProduct.secondaryImage!)}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '2px solid',
                  borderColor: currentImage === liveProduct.secondaryImage ? 'var(--color-burgundy)' : 'var(--color-border)',
                  padding: 0,
                  backgroundColor: 'transparent',
                }}
              >
                <img src={liveProduct.secondaryImage} alt="Angle 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            </div>
          )}

          {/* Security & Authenticity Footnote */}
          <div
            style={{
              padding: '12px',
              backgroundColor: 'var(--color-ivory-pure)',
              borderRadius: '8px',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '11px',
              color: 'var(--color-charcoal-muted)',
            }}
          >
            <Shield size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
            <span>Handcrafted with Selected Stones & Artisanal Craft Materials</span>
          </div>
        </div>

        {/* Right Side: Product Details & Controls */}
        <div
          style={{
            padding: '32px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div>
            {/* Category / Subcategory */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'var(--color-gold-dark)',
                }}
              >
                {liveProduct.category}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>•</span>
              <span style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)', fontWeight: 600 }}>
                {liveProduct.subcategory}
              </span>
              {liveProduct.sku && (
                <>
                  <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>•</span>
                  <span style={{ fontSize: '10px', color: 'var(--color-charcoal-subtle)' }}>
                    SKU: {liveProduct.sku}
                  </span>
                </>
              )}
            </div>

            {/* Product Title */}
            <h1
              id="product-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '26px',
                fontWeight: 600,
                color: 'var(--color-burgundy-dark)',
                lineHeight: 1.25,
                margin: '0 0 6px',
              }}
            >
              {liveProduct.name}
            </h1>

            {liveProduct.subtitle && (
              <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', fontStyle: 'italic', margin: '0 0 14px' }}>
                {liveProduct.subtitle}
              </p>
            )}

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '18px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '28px',
                  fontWeight: 700,
                  color: 'var(--color-burgundy-dark)',
                }}
              >
                {liveProduct.formattedPrice || `₹${liveProduct.price.toLocaleString('en-IN')}`}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                (Inclusive of all taxes)
              </span>
            </div>

            {/* Description */}
            <p
              style={{
                fontSize: '13px',
                lineHeight: 1.6,
                color: 'var(--color-charcoal-muted)',
                marginBottom: '20px',
              }}
            >
              {liveProduct.description}
            </p>

            {/* Specifications Matrix */}
            <div
              style={{
                backgroundColor: 'var(--color-beige)',
                borderRadius: '10px',
                padding: '14px 16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '10px',
                fontSize: '12px',
                marginBottom: '20px',
              }}
            >
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Craft Material
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>{liveProduct.material || 'Craft Setting'}</span>
              </div>
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Craft Finish
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>{liveProduct.karatage || 'Handmade finish'}</span>
              </div>
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Stone & Bead Elements
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>{liveProduct.gemstone || 'Selected stone beads [Material details awaiting client confirmation]'}</span>
              </div>
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Workshop Stock
                </span>
                <span style={{ fontWeight: 600, color: isOutOfStock ? '#dc2626' : 'var(--color-charcoal)' }}>
                  {isOutOfStock ? '0 units (Workshop in progress)' : `${liveProduct.quantity} unit(s) available`}
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                  Select Specification / Size:
                </label>
                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '11px',
                    color: 'var(--color-burgundy)',
                    fontWeight: 600,
                  }}
                >
                  <Ruler size={12} />
                  <span>Sizing & Craft Assistance</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {sizeOptions.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      padding: '7px 14px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 600,
                      border: '1px solid',
                      borderColor: activeSize === sz ? 'var(--color-burgundy)' : 'var(--color-border)',
                      backgroundColor: activeSize === sz ? 'var(--color-burgundy)' : 'var(--color-ivory)',
                      color: activeSize === sz ? 'var(--color-ivory)' : 'var(--color-charcoal)',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector Bounded by Stock */}
            {!isOutOfStock && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)' }}>
                  Quantity:
                </span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: 'var(--color-beige)',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <button
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    disabled={qty <= 1}
                    style={{ padding: '6px 12px', color: 'var(--color-charcoal-muted)' }}
                  >
                    -
                  </button>
                  <span style={{ minWidth: '32px', textAlign: 'center', fontSize: '13px', fontWeight: 600 }}>
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((prev) => Math.min(liveProduct.quantity, prev + 1))}
                    disabled={qty >= liveProduct.quantity}
                    style={{ padding: '6px 12px', color: 'var(--color-charcoal-muted)' }}
                  >
                    +
                  </button>
                </div>
                {qty >= liveProduct.quantity && (
                  <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                    (Maximum available from workshop)
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                justifyContent: 'center',
                backgroundColor: isOutOfStock ? 'var(--color-border)' : 'var(--color-burgundy)',
                borderColor: isOutOfStock ? 'var(--color-border)' : 'var(--color-burgundy)',
                color: isOutOfStock ? 'var(--color-charcoal-subtle)' : 'var(--color-ivory)',
                cursor: isOutOfStock ? 'not-allowed' : 'pointer',
              }}
            >
              <ShoppingBag size={16} />
              <span>{isOutOfStock ? 'Currently Unavailable' : `Add to Bag • ₹${(liveProduct.price * qty).toLocaleString('en-IN')}`}</span>
            </button>

            <button
              onClick={handleWhatsAppInquiry}
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '9999px',
                backgroundColor: 'transparent',
                border: '1px solid #25D366',
                color: '#15803d',
                fontSize: '12px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(37, 211, 102, 0.08)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <MessageCircle size={15} style={{ color: '#25D366' }} />
              <span>Inquire on WhatsApp About This Piece</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
