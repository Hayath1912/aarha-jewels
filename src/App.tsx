import React, { Suspense, lazy } from 'react';
import { AarhaJewelsProvider, useAarhaJewels } from './context/AarhaJewelsContext';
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
import { CartDrawer } from './components/jewellery/CartDrawer';
import { ProductDetailModal } from './components/jewellery/ProductDetailModal';
import { ProductDetailPage } from './components/jewellery/ProductDetailPage';
import { AuthModal } from './components/jewellery/AuthModal';
import { CustomerAccountView } from './components/jewellery/CustomerAccountView';
import { CheckoutModal } from './components/jewellery/CheckoutModal';
import { OrderConfirmationModal } from './components/jewellery/OrderConfirmationModal';
import { OrderHistoryModal } from './components/jewellery/OrderHistoryModal';
import { WhatsAppModal } from './components/jewellery/WhatsAppModal';
import { PolicyModal } from './components/jewellery/PolicyModal';
import { PolicyPageView } from './components/jewellery/PolicyPageView';
import { SearchModal } from './components/jewellery/SearchModal';
import { MobileMenuDrawer } from './components/jewellery/MobileMenuDrawer';
import { GiftCardModal } from './components/jewellery/GiftCardModal';
import { ToastContainer } from './components/jewellery/ToastContainer';

const AtelierAdminPortal = lazy(() =>
  import('./components/jewellery/admin/AtelierAdminPortal').then((module) => ({
    default: module.AtelierAdminPortal,
  }))
);

const StorefrontRouter: React.FC = () => {
  const { route } = useAarhaJewels();

  if (route.view === 'admin') {
    return (
      <Suspense
        fallback={
          <div
            style={{
              minHeight: '100vh',
              backgroundColor: 'var(--color-ivory)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-teal-dark)',
              fontWeight: 600,
            }}
          >
            Loading Aarha Jewels Administration Portal...
          </div>
        }
      >
        <AtelierAdminPortal />
        <ToastContainer />
      </Suspense>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-ivory)' }}>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" style={{ flex: 1 }}>
        {route.view === 'home' && (
          <>
            <HeroSection />
            <FeaturedCollections />
            <ShopCatalogue embeddedInHome />
            <OurStorySection />
            <ImpactSection />
            <TestimonialsSection />
            <OurProgramsSection />
            <GiftCardsSection />
            <NewsletterSection />
          </>
        )}

        {route.view === 'shop' && <ShopCatalogue embeddedInHome={false} />}
        {route.view === 'product' && <ProductDetailPage productId={route.productId} />}
        {route.view === 'account' && <CustomerAccountView />}
        {route.view === 'policy' && <PolicyPageView policyKey={route.policyKey} />}
      </main>

      <Footer />

      {/* Shared Modals, Drawers & Notifications */}
      <CartDrawer />
      <ProductDetailModal />
      <AuthModal />
      <CheckoutModal />
      <OrderConfirmationModal />
      <OrderHistoryModal />
      <WhatsAppModal />
      <PolicyModal />
      <SearchModal />
      <MobileMenuDrawer />
      <GiftCardModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AarhaJewelsProvider>
      <StorefrontRouter />
    </AarhaJewelsProvider>
  );
}

export default App;
