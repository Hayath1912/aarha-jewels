# Aarha Jewels — Phase 1 Completion Roadmap

## Milestone 1: Codebase & Skill Audit, Architecture & Plan [COMPLETE]
- [x] Inspect codebase, skills, dependencies, and prior audit findings
- [x] Define Phase 1 architecture, data contracts, and milestone checklist

## Milestone 2: Design System & Complete Visual Redesign [COMPLETE]
- [x] Update `index.html` favicon (#008080), SEO meta, Open Graph, `robots.txt`, `sitemap.xml`
- [x] Upgrade `src/index.css` semantic Teal tokens, accessible contrast, typography scale, scroll reveal, and focus/hover rules
- [x] Redesign `HeroSection.tsx`: remove duplicate CTAs, add craftwork slideshow with manual controls, pause button & reduced-motion support
- [x] Align all storefront copy, local craft imagery (replace Unsplash fine-jewellery URLs), and `README.md` with Aarha Jewels' authentic identity
- [x] Add `src/config/siteConfig.ts` and `src/services/supabaseSchemaBlueprint.ts` for pending client settings & Supabase-ready schema

## Milestone 3: Customer Storefront, Catalogue, Product Details & Cart [COMPLETE]
- [x] Implement lightweight SPA URL routing (`/`, `/shop`, `/product/:id`, `/account`, `/admin`, `/policies/:key`)
- [x] Upgrade `FeaturedCollections` (interactive category filter links), `ShopCatalogue` (active-only filter, clear UX, dedicated `/shop` support)
- [x] Fix `ProductDetailModal` stale state, heading hierarchy, optional variant display, and `/product/:id` view
- [x] Fix `CartDrawer` & `AarhaJewelsContext` multi-size cart identity, live price/stock revalidation, and mandatory checkout auth gate

## Milestone 4: Authentication, Customer Accounts, Checkout & Manual Payment [COMPLETE]
- [x] Build secure local auth (`AuthModal`, `localStore` with Web Crypto SHA-256 salted hashing, no auto-create on login, password recovery flow)
- [x] Build `CustomerAccountView` (profile edit, saved address book, password update, strictly isolated customer orders & tracking) and fix `OrderHistoryModal`
- [x] Upgrade `CheckoutModal` (authenticated-only, address selector, revalidation, policy consent) + `OrderConfirmationModal` (QR/payment link display when configured, UTR/proof submission, zero customer payment self-verification)

## Milestone 5: Complete Admin Dashboard, Inventory, Orders & Payment Verification [COMPLETE]
- [x] Add Admin Login gate (`AdminLoginView`) + role verification (remove unauthenticated public admin button from customer header)
- [x] Refactor `AtelierAdminPortal` into clean modular tabs: Overview, Catalogue & Inventory (archive/restore, image upload preview, categories), 7-step Import Preview/Diff/Approval, Orders (8 statuses + transition validation + audit log), Separate Payment Verification Queue, Customers, Enquiries & Policy/Site Config

## Milestone 6: Responsive, Accessibility, SEO & Performance Optimization [COMPLETE]
- [x] Fix mobile header crowding, modal responsive grids, floating badge overlaps, `16px` mobile inputs, `overscroll-behavior: contain`
- [x] Implement `useFocusTrap` for all modals/drawers, keyboard-accessible cards, ARIA tabs, and contrast fixes
- [x] Lazy-load `AtelierAdminPortal` (`React.lazy`) and add functional Contact/Enquiry form + Return/Refund & Grievance policies

## Milestone 7: Regression Testing & Production-Readiness Review [COMPLETE — WITH CAVEATS]
- [x] Build Node `--test` automated verification suite (`tests/phase1.test.mjs`) for cart variant keys/revalidation/merge and order/payment transition rules
- [x] Run `npx tsc --noEmit`, `npm run build`, `node --test tests/phase1.test.mjs`, and check CodeRabbit auth status
- [ ] Live Chrome visual inspection (`chrome-devtools-mcp` unavailable) & CodeRabbit review (`coderabbit auth login` required)
