import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { ArrowLeft, ShoppingBag, MessageCircle, ShieldCheck, AlertCircle } from 'lucide-react';

export const ProductDetailPage: React.FC<{ productId: string }> = ({ productId }) => {
  const { products, addToCart, navigateTo, openWhatsAppModal } = useAarhaJewels();
  const product = products.find((p) => p.id === productId);

  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.primaryImage);
      setSelectedSize(
        product.availableSizes && product.availableSizes.length > 0
          ? product.availableSizes[0]
          : product.size
      );
      setQty(1);
    }
  }, [product?.id]);

  if (!product || product.isActive === false) {
    return (
      <section style={{ padding: '72px var(--content-padding-x)', maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
        <AlertCircle size={44} style={{ color: 'var(--color-gold-dark)', margin: '0 auto 14px' }} aria-hidden="true" />
        <h1 className="section-heading" style={{ marginBottom: '10px' }}>
          Creation Not Found
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--color-charcoal-muted)', marginBottom: '24px' }}>
          This handmade piece is unavailable or has been archived from our active catalogue.
        </p>
        <button type="button" onClick={() => navigateTo({ view: 'shop' })} className="btn-primary">
          <ArrowLeft size={15} />
          <span>Return to Shop Catalogue</span>
        </button>
      </section>
    );
  }

  const isOutOfStock = product.quantity <= 0;
  const currentImg = selectedImage || product.primaryImage;
  const hasVariants = Boolean(product.availableSizes && product.availableSizes.length > 1);

  return (
    <section style={{ padding: '36px var(--content-padding-x) 84px', maxWidth: '1240px', margin: '0 auto' }}>
      <button
        type="button"
        onClick={() => navigateTo({ view: 'shop' })}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          fontWeight: 700,
          color: 'var(--color-teal-deep)',
          marginBottom: '24px',
        }}
      >
        <ArrowLeft size={15} />
        <span>Back to Catalogue</span>
      </button>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 'clamp(28px, 4vw, 56px)',
          backgroundColor: 'var(--color-ivory-pure)',
          borderRadius: '20px',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-card)',
          padding: 'clamp(20px, 4vw, 40px)',
        }}
      >
        {/* Images */}
        <div>
          <div
            style={{
              aspectRatio: '1 / 1',
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              marginBottom: '14px',
            }}
          >
            <img src={currentImg} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          {product.secondaryImage && (
            <div style={{ display: 'flex', gap: '10px' }}>
              {[product.primaryImage, product.secondaryImage].map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  aria-label={`View photo ${i + 1}`}
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: currentImg === img ? '2px solid var(--color-teal)' : '1px solid var(--color-border)',
                  }}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '8px' }}>
              {product.category} • {product.subcategory}
            </span>
            <h1 className="section-heading" style={{ marginBottom: '10px' }}>
              {product.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '16px' }}>
              <span
                className="tabular-nums"
                style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 700, color: 'var(--color-teal-deep)' }}
              >
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span style={{ fontSize: '12px', color: isOutOfStock ? '#b91c1c' : 'var(--color-teal)' }}>
                {isOutOfStock ? 'Out of Stock' : `${product.quantity} unit(s) available`}
              </span>
            </div>

            <p style={{ fontSize: '15px', lineHeight: 1.72, color: 'var(--color-charcoal-muted)', marginBottom: '20px' }}>
              {product.description}
            </p>

            <div
              style={{
                backgroundColor: 'var(--color-beige)',
                borderRadius: '12px',
                padding: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '12px',
                fontSize: '13px',
                marginBottom: '20px',
              }}
            >
              <div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--color-charcoal-subtle)', display: 'block' }}>
                  Materials
                </span>
                <strong>{product.material || 'Handmade craft materials'}</strong>
              </div>
              <div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--color-charcoal-subtle)', display: 'block' }}>
                  Size / Dimensions
                </span>
                <strong>{product.dimensions || product.size}</strong>
              </div>
              <div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--color-charcoal-subtle)', display: 'block' }}>
                  Stone Elements
                </span>
                <strong>{product.stoneDetail || product.gemstone || 'Selected stone elements'}</strong>
              </div>
              <div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--color-charcoal-subtle)', display: 'block' }}>
                  SKU
                </span>
                <strong>{product.sku || 'Pending'}</strong>
              </div>
            </div>

            {hasVariants && (
              <div style={{ marginBottom: '18px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '8px' }}>
                  Available Options
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {product.availableSizes!.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        border: '1px solid',
                        borderColor: selectedSize === sz ? 'var(--color-teal)' : 'var(--color-border)',
                        backgroundColor: selectedSize === sz ? 'var(--color-teal)' : 'var(--color-ivory)',
                        color: selectedSize === sz ? '#ffffff' : 'var(--color-charcoal)',
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!isOutOfStock && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)' }}>
                  Quantity
                </span>
                <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--color-beige)', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} style={{ padding: '7px 14px' }}>
                    −
                  </button>
                  <span className="tabular-nums" style={{ minWidth: '28px', textAlign: 'center', fontWeight: 700 }}>
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.quantity, q + 1))}
                    disabled={qty >= product.quantity}
                    style={{ padding: '7px 14px' }}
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
              disabled={isOutOfStock}
              onClick={() => addToCart(product, qty, selectedSize || product.size)}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              <ShoppingBag size={16} />
              <span>{isOutOfStock ? 'Out of Stock' : `Add to Bag • ₹${(product.price * qty).toLocaleString('en-IN')}`}</span>
            </button>

            <button
              type="button"
              onClick={() => openWhatsAppModal({ type: 'sizing', title: product.name })}
              className="btn-secondary"
              style={{ width: '100%' }}
            >
              <MessageCircle size={15} />
              <span>Enquire About Sizing &amp; Craft</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--color-charcoal-muted)', paddingTop: '6px' }}>
              <ShieldCheck size={15} style={{ color: 'var(--color-gold-dark)' }} aria-hidden="true" />
              <span>Account required before placing order • Manual payment verification</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
