import React from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { DEFAULT_DELIVERY_CHARGE } from '../../data/aarhaJewelsData';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck, AlertTriangle } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateCartQty,
    setIsCheckoutOpen,
    products,
  } = useAarhaJewels();

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const deliveryCharge = DEFAULT_DELIVERY_CHARGE;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        overflow: 'hidden',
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
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        className="animate-drawer-in"
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          right: 0,
          width: '100%',
          maxWidth: '440px',
          backgroundColor: 'var(--color-ivory-pure)',
          borderLeft: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-drawer)',
          zIndex: 1002,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={18} style={{ color: 'var(--color-burgundy-dark)' }} />
            <h2
              id="cart-drawer-heading"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '20px',
                color: 'var(--color-burgundy-dark)',
                fontWeight: 600,
                margin: 0,
              }}
            >
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            style={{
              padding: '6px',
              borderRadius: '50%',
              color: 'var(--color-charcoal-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart Items List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <ShoppingBag size={48} style={{ color: 'var(--color-charcoal-subtle)', opacity: 0.35, margin: '0 auto 16px' }} />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--color-burgundy-dark)', marginBottom: '8px' }}>
                Your shopping bag is empty
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
                Explore our handmade stone jewellery creations and craft pieces.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn-primary"
                style={{ padding: '10px 24px', fontSize: '11px' }}
              >
                Explore Creations
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              // Check live stock for warnings
              const liveProduct = products.find((p) => p.id === item.product.id) || item.product;
              const isOverStock = item.quantity > liveProduct.quantity;
              const isOutOfStock = liveProduct.quantity <= 0;

              return (
                <div
                  key={item.product.id}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    paddingBottom: '20px',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      width: '76px',
                      height: '92px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: 'var(--color-beige)',
                      border: '1px solid var(--color-border)',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={item.product.primaryImage}
                      alt={item.product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <h4
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '15px',
                            fontWeight: 600,
                            color: 'var(--color-burgundy-dark)',
                            margin: '0 0 4px',
                            lineHeight: 1.3,
                          }}
                        >
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          aria-label={`Remove ${item.product.name} from bag`}
                          style={{ color: 'var(--color-charcoal-subtle)', padding: '2px' }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = '#dc2626')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal-subtle)')}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {item.selectedSize && (
                        <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}>
                          Size: {item.selectedSize}
                        </span>
                      )}

                      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </span>

                      {/* Stock Warning if applicable */}
                      {isOutOfStock ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: '#dc2626', marginTop: '4px' }}>
                          <AlertTriangle size={11} />
                          <span>Currently unavailable from workshop</span>
                        </div>
                      ) : isOverStock ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: '#d97706', marginTop: '4px' }}>
                          <AlertTriangle size={11} />
                          <span>Only {liveProduct.quantity} units available</span>
                        </div>
                      ) : null}
                    </div>

                    {/* Quantity bar */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          backgroundColor: 'var(--color-beige)',
                          borderRadius: '6px',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <button
                          onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          style={{ padding: '4px 8px', color: 'var(--color-charcoal-muted)' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '12px', fontWeight: 600, padding: '0 6px', minWidth: '20px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          style={{ padding: '4px 8px', color: 'var(--color-charcoal-muted)' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer & Checkout Action */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: '24px',
              borderTop: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-ivory)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            {/* Price Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-charcoal-muted)' }}>
                <span>Subtotal:</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-charcoal-muted)' }}>
                <span>Standard Delivery Fee:</span>
                <span>₹{deliveryCharge}</span>
              </div>
              <div style={{ fontSize: '10px', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic' }}>
                *₹200 delivery fee; rate subject to final client commercial confirmation.
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: '8px',
                  marginTop: '4px',
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                  Estimated Total:
                </span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                  ₹{(cartTotal + deliveryCharge).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
              <ShieldCheck size={14} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
              <span>Carefully packaged & verified before dispatch</span>
            </div>

            <button
              onClick={handleProceedToCheckout}
              className="btn-primary"
              style={{ width: '100%', padding: '14px', justifyContent: 'center' }}
            >
              <span>Proceed to Demonstration Checkout</span>
              <ArrowRight size={14} />
            </button>

            <p style={{ fontSize: '10px', textAlign: 'center', color: 'var(--color-charcoal-subtle)', fontStyle: 'italic', margin: 0 }}>
              *Demonstration checkout: Generates local order inquiry.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
