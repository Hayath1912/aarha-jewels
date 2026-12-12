import { SiteRuntimeConfig } from '../types/jewellery';

/**
 * Central configuration placeholders for client-dependent business details.
 * None of these values fabricate live bank accounts, UPI IDs, QR codes, or legal addresses.
 * Once the client supplies official credentials and policies, update here (or via Admin Config).
 */
export const DEFAULT_SITE_CONFIG: SiteRuntimeConfig = {
  paymentConfigured: false,
  paymentQrImageUrl: '',
  paymentLinkUrl: '',
  paymentAccountLabel: '[Official Payment Details Pending Client Confirmation]',
  paymentInstructions:
    'Scan the official Aarha Jewels payment QR code or open the payment link below using your preferred UPI or banking app. After completing payment, enter your transaction reference (UTR) and upload payment proof for team verification.',
  deliveryChargeInr: 200, // Provisional pending commercial confirmation
  shippingCoverageNote: 'Domestic shipping across India [Final rates & coverage pending client confirmation]',
  businessName: 'Aarha Jewels Initiative [Legal Entity Name Pending Client Confirmation]',
  businessAddress: 'Community Craft Workshop [Official Business Address Pending Client Confirmation]',
  supportEmail: 'contact@aarhajewels.com [Pending Client Confirmation]',
  supportPhone: '+91 00000 00000 [Pending Client Confirmation]',
  whatsappDigits: '', // Leave empty until official WhatsApp Business number is confirmed
  grievanceContact: '[Grievance Contact Name & Email Pending Client Confirmation]',
};

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  caption: string;
}

/**
 * Authentic local craftwork slides in public/images/craft/
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-craft-hands',
    image: '/images/craft/hero_flatlay_bg.jpg',
    alt: 'Flat-lay of natural stone beads, wooden trays, teal cord spool, handmade necklace with lotus charm, and bracelet on sunlit woven linen',
    eyebrow: 'Handcrafted with Purpose',
    caption: 'Natural stone-bead creations thoughtfully shaped by hand on woven linen.',
  },
  {
    id: 'slide-workshop-table',
    image: '/images/craft/workshop_original.jpg',
    alt: 'Sorted trays of colourful natural stone beads and handcrafted jewellery tools',
    eyebrow: 'Inclusive Creative Activities',
    caption: 'Colourful stone beads, cords, and tactile craft materials arranged for each session.',
  },
  {
    id: 'slide-stone-strands',
    image: '/images/craft/necklace.jpg',
    alt: 'Finished handmade earth-toned stone bead strand necklace',
    eyebrow: 'Every Piece Tells a Maker’s Story',
    caption: 'Distinctive handmade necklaces and accessories crafted with personal expression.',
  },
  {
    id: 'slide-woven-bracelets',
    image: '/images/craft/bracelet.jpg',
    alt: 'Hand-assembled multi-row stone bead bracelet arranged on natural linen',
    eyebrow: 'Creativity Connected by Purpose',
    caption: 'Every order sustains materials and hands-on community creative sessions.',
  },
];
