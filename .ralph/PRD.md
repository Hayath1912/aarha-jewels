# Ralph Loop — Phase 1 Delivery Backlog

## Milestone 2 — Design System & Visual Redesign
- [x] M2.1: Update `index.html` favicon, meta/OG tags, `public/robots.txt`, `public/sitemap.xml`, and `src/index.css` semantic tokens & motion/a11y rules
- [x] M2.2: Create `src/config/siteConfig.ts` (pending client config placeholders) and `src/services/orderLifecycle.ts` (8 statuses + transition rules)
- [x] M2.3: Redesign `HeroSection.tsx` with full-bleed craft slideshow, manual/pause controls, reduced-motion support, and no duplicate CTAs
- [x] M2.4: Update `Header.tsx`, `AnnouncementBar.tsx`, `OurStorySection.tsx`, `ImpactSection.tsx`, `TestimonialsSection.tsx`, `OurProgramsSection.tsx`, `GiftCardsSection.tsx`, `NewsletterSection.tsx`, `Footer.tsx`, and `aarhaJewelsData.ts` for authentic handmade craft imagery/copy

## Milestone 3 — Storefront, Catalogue, Product Details & Cart
- [x] M3.1: Add lightweight History API URL routing + dedicated `/shop`, `/product/:id`, `/account`, `/policies/:key`, `/admin` support
- [x] M3.2: Upgrade `FeaturedCollections.tsx` (interactive filter links), `ShopCatalogue.tsx` (active-only filter, clear badges), and `SearchModal.tsx`
- [x] M3.3: Fix `ProductDetailModal.tsx` stale state, heading hierarchy, optional variants, and add `ProductDetailPage.tsx`
- [x] M3.4: Fix `CartDrawer.tsx` & `AarhaJewelsContext.tsx` multi-size identity, live revalidation, and mandatory login-before-checkout gate

## Milestone 4 — Authentication, Accounts, Checkout & Manual Payment
- [x] M4.1: Upgrade `localStore.ts` & `AarhaJewelsContext.tsx` with Web Crypto salted password hashing, strict login/register validation, password recovery, saved addresses, and `localEnquiryStore`
- [x] M4.2: Upgrade `AuthModal.tsx` (Sign In, Register, Forgot Password), `OrderHistoryModal.tsx`, and create `CustomerAccountView.tsx` (Profile, Addresses, Password, Isolated Orders)
- [x] M4.3: Upgrade `CheckoutModal.tsx` (authenticated-only, saved address picker, live revalidation) & `OrderConfirmationModal.tsx` (manual QR/link instructions, UTR + proof submission, no customer self-verification)

## Milestone 5 — Admin Dashboard, Inventory, Orders & Payment Verification
- [x] M5.1: Build `AdminLoginView.tsx` and modularize `AtelierAdminPortal.tsx` with protected admin auth
- [x] M5.2: Implement `AdminCatalogueTab.tsx` (soft archive/restore, image upload preview, categories) + `AdminImportTab.tsx` (7-step CSV diff/approval)
- [x] M5.3: Implement `AdminOrdersTab.tsx` (Separate Payment Verification Queue, 8-status Order Transition Engine with audit log), `AdminCustomersTab.tsx`, and `AdminSettingsTab.tsx`

## Milestone 6 — Responsive, Accessibility, Security & Performance
- [x] M6.1: Fix mobile responsive grids, header spacing, `useFocusTrap` across modals, ARIA tabs, and lazy-load `AtelierAdminPortal` (`App.tsx`)
- [x] M6.2: Add functional Contact Enquiry Form, Return & Refund Policy + Contact/Grievance Policy, and update `README.md`

## Milestone 7 — Regression Testing & Verification
- [x] M7.1: Create `tests/phase1.test.mjs` covering cart variants/revalidation/merge, order lifecycle transitions, and payment verification separation (5/5 pass)
- [x] M7.2: Run `npx tsc --noEmit`, `npm run build`, `node --test tests/phase1.test.mjs`, and verify CodeRabbit CLI status (`signed out`)
