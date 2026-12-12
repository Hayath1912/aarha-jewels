import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { NAVIGATION_ITEMS } from '../../data/aarhaJewelsData';
import { Search, ShoppingBag, Menu, Package, User } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen,
    navigateTo,
    route,
    customerOrders,
    currentCustomer,
    openAuthModal,
  } = useAarhaJewels();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    item: (typeof NAVIGATION_ITEMS)[number],
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    if (item.route === '/shop') {
      navigateTo({ view: 'shop' });
      return;
    }
    if (item.href === '#home') {
      navigateTo({ view: 'home' });
      return;
    }
    const anchor = item.href.replace('#', '');
    navigateTo({ view: 'home' }, anchor);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backgroundColor: isScrolled ? 'rgba(248, 245, 239, 0.94)' : 'var(--color-ivory)',
        backdropFilter: isScrolled ? 'blur(16px) saturate(180%)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px) saturate(180%)' : 'none',
        borderBottom: '1px solid',
        borderColor: isScrolled ? 'rgba(0, 128, 128, 0.14)' : 'var(--color-border)',
        transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
        boxShadow: isScrolled ? '0 4px 18px -4px rgba(0, 71, 71, 0.08)' : 'none',
        minHeight: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max-width)',
          margin: '0 auto',
          padding: '6px clamp(12px, 3vw, 28px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          width: '100%',
        }}
      >
        {/* Left: Mobile Menu Button + Primary Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 0', minWidth: 0 }}>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="mobile-only-btn"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              color: 'var(--color-teal-deep)',
              display: 'none',
              flexShrink: 0,
            }}
          >
            <Menu size={21} />
          </button>

          <nav
            aria-label="Primary navigation"
            className="desktop-nav-links"
            style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
          >
            {NAVIGATION_ITEMS.slice(0, 3).map((item) => {
              const isActive =
                (item.route === '/shop' && route.view === 'shop') ||
                (item.href === '#home' && route.view === 'home');
              return (
                <a
                  key={item.label}
                  href={item.route || item.href}
                  onClick={(e) => handleNavClick(item, e)}
                  className="header-nav-link"
                  style={{
                    fontSize: '12px',
                    fontWeight: isActive ? 700 : 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: isActive ? 'var(--color-teal)' : 'var(--color-charcoal)',
                    textDecoration: 'none',
                    padding: '4px 0',
                    whiteSpace: 'nowrap',
                    borderBottom: isActive ? '1.5px solid var(--color-teal)' : '1.5px solid transparent',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Center: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo({ view: 'home' });
          }}
          style={{
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(20px, 2.4vw, 26px)',
              fontWeight: 600,
              letterSpacing: '0.14em',
              lineHeight: 1,
              color: 'var(--color-teal-deep)',
              textTransform: 'uppercase',
            }}
          >
            AARHA
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '3px',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '12px',
                height: '1px',
                backgroundColor: 'var(--color-gold-dark)',
                opacity: 0.7,
              }}
            />
            <span
              style={{
                fontSize: '7.5px',
                fontWeight: 700,
                letterSpacing: '0.32em',
                color: 'var(--color-gold-dark)',
                textTransform: 'uppercase',
              }}
            >
              JEWELS
            </span>
            <span
              aria-hidden="true"
              style={{
                width: '12px',
                height: '1px',
                backgroundColor: 'var(--color-gold-dark)',
                opacity: 0.7,
              }}
            />
          </span>
        </a>

        {/* Right: Secondary Links & Customer Utility Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 'clamp(6px, 1.5vw, 18px)',
            flex: '1 1 0',
            minWidth: 0,
          }}
        >
          <nav
            aria-label="Secondary navigation"
            className="desktop-nav-links"
            style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
          >
            {NAVIGATION_ITEMS.slice(3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(item, e)}
                className="header-nav-link"
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)',
                  textDecoration: 'none',
                  padding: '4px 0',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search handmade creations"
              className="header-icon-btn"
              title="Search"
            >
              <Search size={17} />
            </button>

            {currentCustomer && currentCustomer.role === 'customer' && (
              <button
                type="button"
                onClick={() => navigateTo({ view: 'account' })}
                aria-label={`My orders and account (${customerOrders.length})`}
                className="header-icon-btn desktop-only-pill"
                title="My Orders"
                style={{ position: 'relative' }}
              >
                <Package size={17} />
                {customerOrders.length > 0 && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '5px',
                      right: '5px',
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-gold)',
                    }}
                  />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (currentCustomer?.role === 'admin') {
                  navigateTo({ view: 'admin' });
                } else if (currentCustomer) {
                  navigateTo({ view: 'account' });
                } else {
                  openAuthModal('signin');
                }
              }}
              aria-label={
                currentCustomer
                  ? `Open account for ${currentCustomer.fullName}`
                  : 'Sign in or create an account'
              }
              className="header-icon-btn"
              title={currentCustomer ? currentCustomer.fullName : 'Account / Sign In'}
            >
              {currentCustomer ? (
                <span
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-teal)',
                    color: 'var(--color-ivory-pure)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  {currentCustomer.fullName.charAt(0).toUpperCase()}
                </span>
              ) : (
                <User size={17} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag containing ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-teal-deep)',
                color: 'var(--color-ivory-pure)',
                boxShadow: '0 2px 8px rgba(0, 71, 71, 0.18)',
                transition: 'background-color 0.18s ease',
                flexShrink: 0,
              }}
            >
              <ShoppingBag size={14} style={{ color: 'var(--color-gold-light)' }} aria-hidden="true" />
              <span className="bag-label" style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em' }}>
                Bag
              </span>
              <span
                className="tabular-nums"
                style={{
                  backgroundColor: 'var(--color-gold)',
                  color: 'var(--color-teal-dark)',
                  fontSize: '10px',
                  fontWeight: 700,
                  minWidth: '18px',
                  height: '18px',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 5px',
                }}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .header-nav-link:hover {
          color: var(--color-teal) !important;
        }
        .header-icon-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--color-teal-deep);
          transition: background-color 0.15s ease;
          flex-shrink: 0;
        }
        .header-icon-btn:hover {
          background-color: var(--color-beige);
        }
        @media (max-width: 400px) {
          .bag-label {
            display: none;
          }
          .header-icon-btn {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>
    </header>
  );
};
