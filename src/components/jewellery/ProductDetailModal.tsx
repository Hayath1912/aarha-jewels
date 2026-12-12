import React, { useState, useEffect, useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import {
  X,
  Shield,
  ShoppingBag,
  Ruler,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    activeProductModal,
    setActiveProductModal,
    addToCart,
    openWhatsAppModal,
    products,
    navigateTo,
  } = useAarhaJewels();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [qty, setQty] = useState<number>(1);
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(dialogRef, !!activeProductModal);

  // Reset modal selection state whenever the active product changes
  useEffect(() => {
    if (activeProductModal) {
      setSelectedImage(activeProductModal.primaryImage);
      const firstVariant =
        activeProductModal.availableSizes && activeProductModal.availableSizes.length > 0
          ? activeProductModal.availableSizes[0]
          : activeProductModal.size;
      setSelectedSize(firstVariant);
      setQty(1);
    } else {
      setSelectedImage(null);
      setSelectedSize('');
      setQty(1);
    }
  }, [activeProductModal?.id]);

  if (!activeProductModal) return null;

  const liveProduct = products.find((p) => p.id === activeProductModal.id) || activeProductModal;
  const currentImage = selectedImage || liveProduct.primaryImage;
  const isInactive = liveProduct.isActive === false;
  const isOutOfStock = isInactive || liveProduct.quantity <= 0;
  const isLowStock = !isInactive && liveProduct.quantity > 0 && liveProduct.quantity <= 3;

  const hasVariants = Boolean(liveProduct.availableSizes && liveProduct.availableSizes.length > 1);
  const activeOption = selectedSize || liveProduct.size;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(liveProduct, qty, activeOption);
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
      className="modal-overlay"
      style={{ zIndex: 1000 }}
    >
      <div
        className="modal-backdrop"
        onClick={() => setActiveProductModal(null)}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-card animate-scale-up"
        style={{
          maxWidth: '920px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        <button
          type="button"
          onClick={() => setActiveProductModal(null)}
          aria-label="Close product view"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            zIndex: 10,
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            backgroundColor: 'rgba(248, 245, 239, 0.96)',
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

        {/* Left: Product Photography */}
        <div
          style={{
            backgroundColor: 'var(--color-beige)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '1px solid var(--color-border)',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '1 / 1',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: 'var(--color-ivory-pure)',
              border: '1px solid var(--color-border)',
              marginBottom: '14px',
            }}
          >
            <img
              src={currentImage}
              alt={liveProduct.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span
                style={{
                  backgroundColor: 'rgba(248, 245, 239, 0.94)',
                  color: 'var(--color-teal-deep)',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  border: '1px solid var(--color-border-gold)',
                }}
              >
                Handmade Creation
              </span>

              {isOutOfStock ? (
                <span style={{ backgroundColor: '#b91c1c', color: '#fff', fontSize: '10px', fontWeight: 700, padding: '2px 9px', borderRadius: '9999px' }}>
                  {isInactive ? 'Unavailable' : 'Out of Stock'}
                </span>
              ) : isLowStock ? (
                <span style={{ backgroundColor: '#b45309', color: '#fff', fontSize: '10px', fontWeight: 700, padding: '2px 9px', borderRadius: '9999px' }}>
                  Only {liveProduct.quantity} Left
                </span>
              ) : (
                <span style={{ backgroundColor: 'var(--color-teal)', color: '#fff', fontSize: '10px', fontWeight: 700, padding: '2px 9px', borderRadius: '9999px' }}>
                  In Stock ({liveProduct.quantity})
                </span>
              )}
            </div>
          </div>

          {liveProduct.secondaryImage && (
            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
              {[liveProduct.primaryImage, liveProduct.secondaryImage].map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  aria-label={`View image ${idx + 1} of ${liveProduct.name}`}
                  style={{
                    width: '62px',
                    height: '62px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: currentImage === imgUrl ? '2px solid var(--color-teal)' : '1px solid var(--color-border)',
                    padding: 0,
                  }}
                >
                  <img src={imgUrl} alt={`${liveProduct.name} view ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}

          <div
            style={{
              padding: '12px',
              backgroundColor: 'var(--color-ivory-pure)',
              borderRadius: '8px',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12px',
              color: 'var(--color-charcoal-muted)',
            }}
          >
            <Shield size={16} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
            <span>Handcrafted stone-bead jewellery &amp; craft initiative</span>
          </div>
        </div>

        {/* Right: Product Details */}
        <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gold-dark)' }}>
                  {liveProduct.category}
                </span>
                <span aria-hidden="true">•</span>
                <span style={{ fontSize: '11.5px', color: 'var(--color-charcoal-muted)', fontWeight: 600 }}>
                  {liveProduct.subcategory}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  const id = liveProduct.id;
                  setActiveProductModal(null);
                  navigateTo({ view: 'product', productId: id });
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-teal)', fontWeight: 700 }}
              >
                <span>Full Page</span>
                <ExternalLink size={12} />
              </button>
            </div>

            <h2
              id="product-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '26px',
                fontWeight: 600,
                color: 'var(--color-teal-deep)',
                lineHeight: 1.22,
                margin: '0 0 6px',
              }}
            >
              {liveProduct.name}
            </h2>

            {liveProduct.subtitle && (
              <p style={{ fontSize: '12.5px', color: 'var(--color-charcoal-muted)', fontStyle: 'italic', margin: '0 0 12px' }}>
                {liveProduct.subtitle}
              </p>
            )}

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '16px' }}>
              <span
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '28px',
                  fontWeight: 700,
                  color: 'var(--color-teal-deep)',
                }}
              >
                ₹{liveProduct.price.toLocaleString('en-IN')}
              </span>
              {liveProduct.sku && (
                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                  SKU: {liveProduct.sku}
                </span>
              )}
            </div>

            <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: 'var(--color-charcoal-muted)', marginBottom: '18px' }}>
              {liveProduct.description}
            </p>

            {/* Specifications */}
            <div
              style={{
                backgroundColor: 'var(--color-beige)',
                borderRadius: '10px',
                padding: '14px',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '10px',
                fontSize: '12px',
                marginBottom: '18px',
              }}
            >
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Materials
                </span>
                <span style={{ fontWeight: 600 }}>{liveProduct.material || 'Handmade craft materials'}</span>
              </div>
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Dimensions / Size
                </span>
                <span style={{ fontWeight: 600 }}>{liveProduct.dimensions || liveProduct.size}</span>
              </div>
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Stone / Bead Detail
                </span>
                <span style={{ fontWeight: 600 }}>{liveProduct.stoneDetail || liveProduct.gemstone || 'Selected stone elements'}</span>
              </div>
              <div>
                <span style={{ color: 'var(--color-charcoal-subtle)', display: 'block', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Availability
                </span>
                <span style={{ fontWeight: 700, color: isOutOfStock ? '#b91c1c' : 'var(--color-teal-deep)' }}>
                  {isOutOfStock ? 'Unavailable' : `${liveProduct.quantity} unit(s) ready`}
                </span>
              </div>
            </div>

            {/* Variants (rendered only when catalogue supplies variants) */}
            {hasVariants ? (
              <div style={{ marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                    Select Option:
                  </span>
                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', color: 'var(--color-teal)', fontWeight: 600 }}
                  >
                    <Ruler size={12} />
                    <span>Sizing Enquiry</span>
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {liveProduct.availableSizes!.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        padding: '7px 13px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: 600,
                        border: '1px solid',
                        borderColor: activeOption === sz ? 'var(--color-teal)' : 'var(--color-border)',
                        backgroundColor: activeOption === sz ? 'var(--color-teal)' : 'var(--color-ivory)',
                        color: activeOption === sz ? 'var(--color-ivory-pure)' : 'var(--color-charcoal)',
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Quantity */}
            {!isOutOfStock && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)' }}>
                  Quantity:
                </span>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    backgroundColor: 'var(--color-beige)',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    disabled={qty <= 1}
                    style={{ padding: '6px 12px', color: 'var(--color-charcoal-muted)' }}
                  >
                    −
                  </button>
                  <span className="tabular-nums" style={{ minWidth: '30px', textAlign: 'center', fontSize: '13px', fontWeight: 700 }}>
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((prev) => Math.min(liveProduct.quantity, prev + 1))}
                    disabled={qty >= liveProduct.quantity}
                    style={{ padding: '6px 12px', color: 'var(--color-charcoal-muted)' }}
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              <ShoppingBag size={16} />
              <span>
                {isOutOfStock
                  ? 'Currently Unavailable'
                  : `Add to Bag • ₹${(liveProduct.price * qty).toLocaleString('en-IN')}`}
              </span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppInquiry}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '9999px',
                backgroundColor: 'transparent',
                border: '1px solid rgba(21, 128, 61, 0.4)',
                color: '#166534',
                fontSize: '12px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <MessageCircle size={15} />
              <span>Ask About This Piece on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
