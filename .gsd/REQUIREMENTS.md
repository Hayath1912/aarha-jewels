# Aarha Jewels — Phase 1 Requirements & Specifications

## 1. Brand Identity & Editorial Positioning
- Purpose-driven handmade stone-bead jewellery and craft initiative involving people with disabilities and children with intellectual or developmental disabilities.
- Respectful, dignified storytelling — no pity-based marketing, no healing/precious gemstone claims, no fabricated NGO/impact metrics or testimonials.
- Approved Brand Palette:
  - Primary Teal: `#008080`
  - Deep Teal: `#005F5F`
  - Dark Teal: `#004747`
  - Champagne Gold: `#D6B36A`
  - Warm Ivory: `#F8F5EF`
  - White: `#FFFFFF`
  - Charcoal: `#343434`

## 2. Customer E-Commerce Workflow (Mandatory)
1. Guest browsing, search, category/subcategory filtering, and price/availability sorting.
2. Persistent guest shopping bag with variant-safe item keys (`productId + selectedSize`) and stock/price revalidation.
3. Mandatory account authentication/registration before purchase (no guest checkout); safe guest cart merge on login.
4. Customer account dashboard: profile management, saved addresses, password change/recovery, strictly isolated order history and tracking.
5. Manual payment workflow: business-configured QR code & copyable payment link (pending client assets — never fabricated), customer payment reference/proof submission, `Pending Payment` until admin manually verifies.

## 3. Product Catalogue & Inventory
- Support name, description, category, subcategory, product photos, price, stock quantity, availability, optional sizes/variants (only when supplied), and soft archive/deactivation (`isActive`) so historical orders remain intact.
- Pending client catalogue items clearly marked as sample/pending.

## 4. Admin Portal & Order Lifecycle
- Protected behind strict admin authentication and authorization (`role === 'admin'`).
- Dedicated tabs: Overview, Catalogue & Inventory, Bulk Catalogue Import (preview/diff/approval), Orders & Status Management, Separate Payment Verification Queue, Customers, Enquiries & Content/Policies.
- Exact 8 Order Statuses with validated transitions and audit trail (`previousStatus`, `newStatus`, `admin`, `timestamp`, `reason`):
  `Pending Payment`, `Payment Failed`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`, `Refunded`.

## 5. Technical, Responsive & Quality Standards
- Lightweight SPA URL routing (`/`, `/shop`, `/product/:id`, `/account`, `/admin`, `/policies/:key`) compatible with `vercel.json`.
- Header + Announcement bar ≤ 90px combined on desktop; zero horizontal overflow on `360px`–`1920px`.
- WCAG 2.1 AA contrast, keyboard navigation, modal focus traps, reduced-motion support, and `16px` mobile inputs.
- Supabase-ready schema & adapter contracts without connecting live Supabase, Resend, or Razorpay.
