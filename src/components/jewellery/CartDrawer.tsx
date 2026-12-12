import React, { useRef } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { getCartItemKey } from '../../services/orderLifecycle';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Lock, AlertTriangle } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateCartQty,
    proceedToCheckout,
    products,
    currentCustomer,
    siteConfig,
  } = useAarhaJewels();

  const drawerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(drawerRef, isCartOpen);

  if (!isCartOpen) return null;

  const deliveryCharge = siteConfig.deliveryChargeInr;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      className="drawer-overlay"
    >
      <div
        className="modal-backdrop"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={drawerRef}
        tabIndex={-1}
        className="drawer-panel animate-drawer-in"
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 22px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--color-ivory)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={18} style={{ color: 'var(--color-teal-deep)' }} aria-hidden="true" />
            <h2
              id="cart-drawer-heading"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '21px',
                color: 'var(--color-teal-deep)',
                fontWeight: 600,
                margin: 0,
              }}
            >
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            style={{ padding: '6px', borderRadius: '50%', color: 'var(--color-charcoal-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart Items */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 16px' }}>
              <ShoppingBag size={44} style={{ color: 'var(--color-charcoal-subtle)', opacity: 0.4, margin: '0 auto 14px' }} aria-hidden="true" />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '21px', color: 'var(--color-teal-deep)', marginBottom: '8px' }}>
                Your shopping bag is empty
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--color-charcoal-muted)', marginBottom: '22px', lineHeight: 1.6 }}>
                Explore our handmade stone-bead jewellery and craft accessories.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="btn-primary"
              >
                Explore Creations
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemSize = item.selectedSize || item.product.size;
              const itemKey = getCartItemKey(item.product.id, itemSize);
              const liveProduct = products.find((p) => p.id === item.product.id) || item.product;
              const isInactive = liveProduct.isActive === false;
              const isOutOfStock = isInactive || liveProduct.quantity <= 0;
              const isOverStock = item.quantity > liveProduct.quantity;
              const priceChanged = liveProduct.price !== item.product.price;

              return (
                <div
                  key={itemKey}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    paddingBottom: '18px',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    style={{
                      width: '74px',
                      height: '88px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: 'var(--color-beige)',
                      border: '1px solid var(--color-border)',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={liveProduct.primaryImage}
                      alt={liveProduct.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <h3
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '16px',
                            fontWeight: 600,
                            color: 'var(--color-teal-deep)',
                            margin: '0 0 3px',
                            lineHeight: 1.3,
                          }}
                        >
                          {liveProduct.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, itemSize)}
                          aria-label={`Remove ${liveProduct.name} from bag`}
                          style={{ color: 'var(--color-charcoal-subtle)', padding: '4px' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {itemSize && (
                        <span style={{ fontSize: '11.5px', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}>
                          Option: {itemSize}
                        </span>
                      )}

                      <span className="tabular-nums" style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--color-teal)' }}>
                        ₹{liveProduct.price.toLocaleString('en-IN')}
                      </span>

                      {priceChanged && (
                        <div style={{ fontSize: '11px', color: '#b45309', marginTop: '3px' }}>
                          Price updated from ₹{item.product.price.toLocaleString('en-IN')}
                        </div>
                      )}

                      {isOutOfStock ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#b91c1c', marginTop: '4px' }}>
                          <AlertTriangle size={12} aria-hidden="true" />
                          <span>Unavailable — will be removed on checkout</span>
                        </div>
                      ) : isOverStock ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#b45309', marginTop: '4px' }}>
                          <AlertTriangle size={12} aria-hidden="true" />
                          <span>Only {liveProduct.quantity} available</span>
                        </div>
                      ) : null}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          backgroundColor: 'var(--color-beige)',
                          borderRadius: '6px',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.product.id, item.quantity - 1, itemSize)}
                          aria-label="Decrease quantity"
                          style={{ padding: '5px 9px', color: 'var(--color-charcoal-muted)' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="tabular-nums" style={{ fontSize: '12.5px', fontWeight: 700, padding: '0 8px', minWidth: '24px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.product.id, item.quantity + 1, itemSize)}
                          aria-label="Increase quantity"
                          disabled={isOutOfStock || item.quantity >= liveProduct.quantity}
                          style={{ padding: '5px 9px', color: 'var(--color-charcoal-muted)' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="tabular-nums" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                        ₹{(liveProduct.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: '20px 22px',
              borderTop: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-ivory)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
                <span>Subtotal</span>
                <span className="tabular-nums">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--color-charcoal-muted)' }}>
                <span>Provisional Delivery Fee</span>
                <span className="tabular-nums">₹{deliveryCharge}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: '8px',
                  marginTop: '2px',
                }}
              >
                <span style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-charcoal-subtle)' }}>
                  Estimated Total
                </span>
                <span className="tabular-nums" style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 700, color: 'var(--color-teal-deep)' }}>
                  ₹{(cartTotal + deliveryCharge).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {!currentCustomer && (
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-beige)',
                  border: '1px solid var(--color-border-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '11.5px',
                  color: 'var(--color-teal-deep)',
                }}
              >
                <Lock size={14} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
                <span>Account required to complete order — your bag will be saved &amp; merged after sign in.</span>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11.5px', color: 'var(--color-charcoal-muted)' }}>
              <ShieldCheck size={14} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} aria-hidden="true" />
              <span>Stock &amp; pricing revalidated before order confirmation</span>
            </div>

            <button
              type="button"
              onClick={proceedToCheckout}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              <span>{currentCustomer ? 'Proceed to Checkout' : 'Sign In & Proceed to Checkout'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
