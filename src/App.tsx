import React from 'react';
import { AarhaJewelsProvider, useAarhaJewels } from './context/AarhaJewelsContext';

// Storefront Sections
import { AnnouncementBar } from './components/jewellery/AnnouncementBar';
import { Header } from './components/jewellery/Header';
import { HeroSection } from './components/jewellery/HeroSection';
import { FeaturedCollections } from './components/jewellery/FeaturedCollections';
import { ShopCatalogue } from './components/jewellery/ShopCatalogue';
import { OurStorySection } from './components/jewellery/OurStorySection';
import { ImpactSection } from './components/jewellery/ImpactSection';
import { TestimonialsSection } from './components/jewellery/TestimonialsSection';
import { OurProgramsSection } from './components/jewellery/OurProgramsSection';
import { GiftCardsSection } from './components/jewellery/GiftCardsSection';
import { NewsletterSection } from './components/jewellery/NewsletterSection';
import { Footer } from './components/jewellery/Footer';

// Admin Interface
import { AtelierAdminPortal } from './components/jewellery/admin/AtelierAdminPortal';

// Interactive Overlays & Modals
import { CartDrawer } from './components/jewellery/CartDrawer';
import { ProductDetailModal } from './components/jewellery/ProductDetailModal';
import { CheckoutModal } from './components/jewellery/CheckoutModal';
import { OrderConfirmationModal } from './components/jewellery/OrderConfirmationModal';
import { OrderHistoryModal } from './components/jewellery/OrderHistoryModal';
import { PolicyModal } from './components/jewellery/PolicyModal';
import { WhatsAppModal } from './components/jewellery/WhatsAppModal';
import { SearchModal } from './components/jewellery/SearchModal';
import { GiftCardModal } from './components/jewellery/GiftCardModal';
import { MobileMenuDrawer } from './components/jewellery/MobileMenuDrawer';
import { AuthModal } from './components/jewellery/AuthModal';
import { ToastContainer } from './components/jewellery/ToastContainer';

function AarhaJewelsApp() {
  const { currentView } = useAarhaJewels();

  // If currently in Atelier Admin Portal mode
  if (currentView === 'admin') {
    return (
      <>
        <AtelierAdminPortal />
        <ToastContainer />
      </>
    );
  }

  // Customer Storefront Journey
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-ivory)',
        color: 'var(--color-charcoal)',
      }}
    >
      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>

      {/* Section 1: Announcement bar */}
      <AnnouncementBar />

      {/* Section 2: Header and navigation */}
      <Header />

      {/* Main Content Flow */}
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* Section 3: Hero section */}
        <HeroSection />

        {/* Section 4: Featured collections */}
        <FeaturedCollections />

        {/* Section 5: Complete Shop & Product Catalogue with Category/Subcategory Filters & Sorting */}
        <ShopCatalogue embeddedInHome={true} />

        {/* Section 6: Our Story & Heritage */}
        <OurStorySection />

        {/* Section 7: Impact & CSR (100% Recycled Gold & Ethical Gems) */}
        <ImpactSection />

        {/* Section 8: Testimonials & Client Patron Memoirs (Phase 1 Approved) */}
        <TestimonialsSection />

        {/* Deferred to Phase 2: Our Programs (Roadmap Preview) */}
        <OurProgramsSection />

        {/* Deferred to Phase 2: Gift Cards (Roadmap Preview) */}
        <GiftCardsSection />

        {/* Section 11: Atelier Correspondence Newsletter & Direct Contact CTA */}
        <NewsletterSection />
      </main>

      {/* Section 12: Footer & Policy Links */}
      <Footer />

      {/* Interactive Overlays, Drawers & Modals */}
      <CartDrawer />
      <ProductDetailModal />
      <CheckoutModal />
      <OrderConfirmationModal />
      <OrderHistoryModal />
      <AuthModal />
      <PolicyModal />
      <WhatsAppModal />
      <SearchModal />
      <GiftCardModal />
      <MobileMenuDrawer />
      <ToastContainer />
    </div>
  );
}

export function App() {
  return (
    <AarhaJewelsProvider>
      <AarhaJewelsApp />
    </AarhaJewelsProvider>
  );
}

export default App;
