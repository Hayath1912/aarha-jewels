import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../context/AarhaJewelsContext';
import { NAVIGATION_ITEMS } from '../../data/aarhaJewelsData';
import { Search, ShoppingBag, Menu, Shield, Package, MessageCircle, User } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen,
    setIsOrderHistoryOpen,
    openWhatsAppModal,
    setCurrentView,
    currentView,
    demoOrders,
    currentCustomer,
    openAuthModal,
  } = useAarhaJewels();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href === '#contact') {
      e.preventDefault();
      openWhatsAppModal();
    } else if (href === '#shop') {
      if (currentView !== 'home') {
        setCurrentView('home');
      }
    }
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backgroundColor: isScrolled ? 'rgba(250, 248, 245, 0.94)' : 'var(--color-ivory)',
        backdropFilter: isScrolled ? 'blur(16px) saturate(180%)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px) saturate(180%)' : 'none',
        borderBottom: '1px solid',
        borderColor: isScrolled ? 'rgba(74, 21, 37, 0.08)' : 'var(--color-border)',
        transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: isScrolled ? '0 4px 20px -6px rgba(74, 21, 37, 0.04)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        {/* Left: Mobile Menu Button + Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open mobile navigation menu"
            className="mobile-only-btn"
            style={{
              padding: '6px',
              color: 'var(--color-burgundy)',
              display: 'none',
            }}
          >
            <Menu size={22} />
          </button>

          {/* Desktop Left Nav Links */}
          <nav aria-label="Primary navigation" className="desktop-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {NAVIGATION_ITEMS.slice(0, 3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  position: 'relative',
                  padding: '4px 0',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal)')}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Center: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            if (currentView !== 'home') {
              e.preventDefault();
              setCurrentView('home');
            }
          }}
          style={{
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            userSelect: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(22px, 3.2vw, 32px)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              lineHeight: 1,
              color: 'var(--color-burgundy-dark)',
              textTransform: 'uppercase',
            }}
          >
            AARHA
          </span>
          <span
            style={{
              fontSize: '8.5px',
              fontWeight: 600,
              letterSpacing: '0.34em',
              color: 'var(--color-gold-dark)',
              textTransform: 'uppercase',
              marginTop: '4px',
            }}
          >
            JEWELS
          </span>
        </a>

        {/* Right: Remaining Nav Links + Atelier Admin & Utility Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          {/* Desktop Right Nav Links */}
          <nav aria-label="Secondary navigation" className="desktop-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {NAVIGATION_ITEMS.slice(3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  padding: '4px 0',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-charcoal)')}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Initiative Admin Switch Button */}
          <button
            onClick={() => setCurrentView(currentView === 'admin' ? 'home' : 'admin')}
            aria-label="Initiative administration and catalogue management"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '9999px',
              border: '1px solid var(--color-gold)',
              backgroundColor: currentView === 'admin' ? 'var(--color-burgundy)' : 'var(--color-beige)',
              color: currentView === 'admin' ? 'var(--color-ivory)' : 'var(--color-burgundy-dark)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              transition: 'all 0.15s ease',
            }}
            title="Switch to local Initiative Management & Demo Orders"
          >
            <Shield size={12} style={{ color: currentView === 'admin' ? 'var(--color-gold-light)' : 'var(--color-gold-dark)' }} />
            <span>{currentView === 'admin' ? 'Exit Admin' : 'Admin Portal'}</span>
          </button>

          {/* Action Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search collections and products"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-burgundy)',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <Search size={17} />
            </button>

            {/* Orders History Icon */}
            <button
              onClick={() => setIsOrderHistoryOpen(true)}
              aria-label={`Demonstration order history (${demoOrders.length} orders)`}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-burgundy)',
                position: 'relative',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              title="Demonstration Order History"
            >
              <Package size={17} />
              {demoOrders.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-gold-dark)',
                  }}
                />
              )}
            </button>

            {/* Account Profile / Sign In Button */}
            <button
              onClick={() => (currentCustomer ? setIsOrderHistoryOpen(true) : openAuthModal('signin'))}
              aria-label={currentCustomer ? `Account of ${currentCustomer.fullName}` : 'Sign in to your patron account'}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-burgundy)',
                transition: 'background-color 0.15s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              title={currentCustomer ? `Signed in as ${currentCustomer.fullName}` : 'Patron Account / Sign In'}
            >
              {currentCustomer ? (
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-burgundy)',
                    color: 'var(--color-ivory)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  {currentCustomer.fullName.charAt(0).toUpperCase()}
                </div>
              ) : (
                <User size={17} />
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag containing ${cartCount} items`}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 13px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-burgundy)',
                color: 'var(--color-ivory)',
                border: 'none',
                boxShadow: '0 2px 8px rgba(74, 21, 37, 0.16)',
                transition: 'background-color 0.15s ease',
              }}
            >
              <ShoppingBag size={14} style={{ color: 'var(--color-gold-light)' }} />
              <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em' }}>
                Bag
              </span>
              <span
                style={{
                  backgroundColor: 'var(--color-gold)',
                  color: 'var(--color-burgundy-dark)',
                  fontSize: '10px',
                  fontWeight: 700,
                  minWidth: '18px',
                  height: '18px',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav-links {
            display: none !important;
          }
          .mobile-only-btn {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
};
