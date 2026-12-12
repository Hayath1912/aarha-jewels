# Aarha Jewels — Phase 1 Storefront & Administration Web Application

Aarha Jewels is a purpose-driven handmade stone-bead jewellery and creative craft initiative. Through structured, hands-on craft workshops, people with disabilities and children with intellectual or developmental disabilities participate in bead selection, sorting, threading, and jewellery making.

## Visual Brand System
- **Primary Teal:** `#008080`
- **Deep Teal:** `#005F5F`
- **Dark Teal:** `#004747`
- **Champagne Gold:** `#D6B36A` (accessible dark-gold text variant `#7A5C22`)
- **Warm Ivory:** `#F8F5EF`
- **White:** `#FFFFFF`
- **Charcoal:** `#343434`

## Implemented Phase 1 Capabilities
- **Responsive Storefront & Routing (`/`, `/shop`, `/product/:id`, `/account`, `/policies/:key`, `/admin`)**
  - Editorial homepage with interactive 4-slide craftwork hero, manual controls, pause/play toggle, and `prefers-reduced-motion` support.
  - Browseable catalogue with search, category & subcategory filtering, price/availability sorting, and quick-view modals plus shareable product detail routes.
  - Persistent variant-safe guest shopping bag (`productId + selectedSize`) with stock/price revalidation and guest-to-account cart merge on login.
- **Mandatory Customer Authentication & Account Portal**
  - Salted SHA-256 local authentication (Web Crypto API) with customer registration, sign-in, password recovery flow (local development mode until email integration is connected), profile management, saved delivery addresses, and customer-scoped order tracking.
  - Guest checkout is disabled: unauthenticated visitors are routed through sign-in/registration while keeping their bag preserved.
- **Manual Payment QR / Link Workflow & Order Lifecycle**
  - Orders start in `Pending Payment` (Awaiting Payment) with immutable order-item snapshots.
  - Checkout displays configured payment QR code / payment link when supplied by the client, or clean pending-configuration messaging without fake QR/UPI details.
  - Customers submit transaction reference (UTR) and optional payment proof; only administrators can verify payment (`Confirmed`) or flag failure (`Payment Failed`), separate from fulfillment transitions (`Processing`, `Shipped`, `Delivered`, `Cancelled`, `Refunded`) and tracked in an audit log.
- **Role-Gated Administration Portal (`/admin`)**
  - Requires signed-in `admin` role (with one-time local initial admin setup when no local admin exists).
  - Product & inventory management with safe soft-archiving (`isActive: false`) so ordered items remain preserved in customer histories.
  - 7-step client CSV catalogue import with template download, validation, duplicate detection, row selection, and summary.
  - Payment verification queue, order fulfillment status management, customer directory, enquiry inbox, runtime config editor, and policy editor.

## Local Development & Verification
```bash
npm install
npm run dev
npm run build
npx tsc --noEmit
node --test tests/phase1.test.mjs
```

## Pending Client-Supplied Items & Future Production Integration
- Final client product catalogue (CSV/Excel), real product photographs, prices, dimensions, and initial stock quantities.
- Official client payment QR code image, payment link, and beneficiary label.
- Confirmed legal business name, registered address, customer support email, WhatsApp Business digits, shipping rates/zones, final legal policy wording, and approved testimonials.
- Planned backend migration to Supabase Auth, PostgreSQL + Row-Level Security (documented in `src/services/supabaseSchemaBlueprint.ts`), Supabase Storage, and official email notifications (not yet connected in Phase 1).
