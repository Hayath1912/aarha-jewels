import {
  JewelleryProduct,
  JewelleryCollection,
  NavigationItem,
  DemoOrder,
  TestimonialItem,
  PolicyKey,
  PolicyContent,
} from '../types/jewellery';

export const ANNOUNCEMENT_TEXT =
  'Handmade stone-bead jewellery & craft creations shaped with care — every purchase supports inclusive creative workshops.';

export const DEFAULT_DELIVERY_CHARGE = 200; // Provisional flat INR rate pending client confirmation

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Home', href: '#home', route: '/' },
  { label: 'Shop', href: '#shop', route: '/shop' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Impact & Purpose', href: '#impact' },
  { label: 'Supporters', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const FEATURED_COLLECTIONS: JewelleryCollection[] = [
  {
    id: 'collection-necklaces',
    categoryKey: 'necklaces',
    title: 'Handmade Necklaces',
    tagline: 'Hand-Threaded Stone Strands',
    description:
      'Carefully threaded stone-bead necklaces and colourful strands created through patient hands-on crafting.',
    image: '/images/craft/necklace.jpg',
  },
  {
    id: 'collection-bracelets',
    categoryKey: 'bracelets',
    title: 'Handmade Bracelets',
    tagline: 'Colourful Bead & Cord Bands',
    description:
      'Colourful stone-bead bracelets and wristbands arranged and assembled during creative craft sessions.',
    image: '/images/craft/bracelet.jpg',
  },
  {
    id: 'collection-earrings',
    categoryKey: 'earrings',
    title: 'Handcrafted Earrings',
    tagline: 'Colourful Stone Drops & Hoops',
    description:
      'Drop and hoop earrings featuring small colourful stone pieces and hand-shaped wire forms.',
    image: '/images/craft/earrings.jpg',
  },
  {
    id: 'collection-rings',
    categoryKey: 'rings',
    title: 'Handmade Rings & Bands',
    tagline: 'Small Stone Pieces & Wire',
    description:
      'Individually shaped stone rings and crafted bands made through creative hands-on craft sessions.',
    image: '/images/craft/ring.jpg',
  },
];

/**
 * Sample Catalogue Entries (Final Client Product Catalogue, Prices & Stock Pending).
 * Uses authentic local craft imagery in /public/images/craft/.
 * Do not treat sample prices/quantities as final commercial catalogue data.
 */
export const DEMO_PRODUCTS: JewelleryProduct[] = [
  {
    id: 'prod-sunburst-stone-ring',
    name: 'Handcrafted Sunburst Stone Ring [Sample]',
    primaryImage: '/images/craft/ring.jpg',
    secondaryImage: '/images/craft/cluster_ring.jpg',
    description:
      'A handmade stone ring featuring a selected polished stone piece in a crafted setting. [Sample description — final client catalogue pending.]',
    category: 'rings',
    subcategory: 'Stone Rings',
    quantity: 6,
    price: 450,
    size: 'Adjustable / Standard Band [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹450',
    material: 'Handcrafted wire setting with stone piece',
    stoneDetail: 'Polished stone element [Final material details pending client input]',
    craftFinish: 'Handmade craft finish',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-001',
    featured: true,
  },
  {
    id: 'prod-earth-stone-necklace',
    name: 'Handmade Earth & Stone Strand Necklace [Sample]',
    primaryImage: '/images/craft/necklace.jpg',
    secondaryImage: '/images/craft/workshop_original.jpg',
    description:
      'Colourful stone beads and textured craft beads individually assembled on durable cord during hands-on creative sessions. [Sample entry — final client catalogue pending.]',
    category: 'necklaces',
    subcategory: 'Strand Necklaces',
    quantity: 4,
    price: 650,
    size: '16 Inch + Extender [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹650',
    material: 'Hand-threaded durable cord with stone beads',
    stoneDetail: 'Selected stone beads [Final material details pending client input]',
    craftFinish: 'Handcrafted cord closure',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-002',
    featured: true,
  },
  {
    id: 'prod-green-stone-earrings',
    name: 'Forest Green Stone Drop Earrings [Sample]',
    primaryImage: '/images/craft/earrings.jpg',
    secondaryImage: '/images/craft/hoop_earrings.jpg',
    description:
      'Handmade green-toned stone drops carefully assembled on crafted hooks with attention to colour balance. [Sample entry — final client catalogue pending.]',
    category: 'earrings',
    subcategory: 'Drop Earrings',
    quantity: 3,
    price: 380,
    size: 'Drop Approx. 30mm [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹380',
    material: 'Hand-formed wire and stone elements',
    stoneDetail: 'Shaped green stone pieces [Final material details pending client input]',
    craftFinish: 'Handmade earring hooks',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-003',
    featured: true,
  },
  {
    id: 'prod-woven-bead-bracelet',
    name: 'Woven Stone Bead Bracelet [Sample]',
    primaryImage: '/images/craft/bracelet.jpg',
    secondaryImage: '/images/craft/workshop_original.jpg',
    description:
      'Handcrafted with small stone beads arranged in textured rows along a flexible cord base, reflecting patient hands-on beadwork. [Sample entry — final client catalogue pending.]',
    category: 'bracelets',
    subcategory: 'Beaded Bracelets',
    quantity: 5,
    price: 350,
    size: 'Standard Elastic / Adjustable [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹350',
    material: 'Flexible craft cord with stone bead arrangement',
    stoneDetail: 'Small stone beads [Final material details pending client input]',
    craftFinish: 'Hand-knotted closure',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-004',
    featured: true,
  },
  {
    id: 'prod-indigo-cluster-ring',
    name: 'Indigo Stone Cluster Ring [Sample]',
    primaryImage: '/images/craft/cluster_ring.jpg',
    secondaryImage: '/images/craft/ring.jpg',
    description:
      'A creative arrangement of small blue-toned stone pieces shaped by hand. Subtle variations reflect the maker’s touch. [Sample entry — final client catalogue pending.]',
    category: 'rings',
    subcategory: 'Stone Rings',
    quantity: 2,
    price: 490,
    size: 'Adjustable Band [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹490',
    material: 'Handcrafted wire setting with stone cluster',
    stoneDetail: 'Blue-toned stone accents [Final material details pending client input]',
    craftFinish: 'Hand-finished craft wire',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-005',
    featured: false,
  },
  {
    id: 'prod-multi-stone-necklace',
    name: 'Multi-Stone Hand-Linked Necklace [Sample]',
    primaryImage: '/images/craft/necklace.jpg',
    secondaryImage: '/images/craft/hero_banner.jpg',
    description:
      'Linked craft segments holding small graduated stone beads assembled one step at a time during creative sessions. [Sample entry — final client catalogue pending.]',
    category: 'necklaces',
    subcategory: 'Handmade Necklaces',
    quantity: 1,
    price: 780,
    size: '16.5 Inch [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹780',
    material: 'Hand-linked craft cord & stone beads',
    stoneDetail: 'Graduated stone elements [Final material details pending client input]',
    craftFinish: 'Handmade hook clasp',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-006',
    featured: false,
  },
  {
    id: 'prod-stone-hoop-earrings',
    name: 'Stone-Accented Hoop Earrings [Sample]',
    primaryImage: '/images/craft/hoop_earrings.jpg',
    secondaryImage: '/images/craft/earrings.jpg',
    description:
      'Lightweight circular hoops accented with hand-placed small stone elements for everyday wear. [Sample entry — final client catalogue pending.]',
    category: 'earrings',
    subcategory: 'Hoop Earrings',
    quantity: 8,
    price: 320,
    size: '14mm Diameter [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹320',
    material: 'Hand-shaped wire with stone accents',
    stoneDetail: 'Small stone pieces [Final material details pending client input]',
    craftFinish: 'Hand-formed clasp',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-007',
    featured: false,
  },
  {
    id: 'prod-textured-stone-cuff',
    name: 'Hand-Formed Stone Cuff Bracelet [Sample]',
    primaryImage: '/images/craft/bracelet.jpg',
    secondaryImage: '/images/craft/workshop_original.jpg',
    description:
      'An open textured bracelet accented with two smoothly polished stone finials. [Sample entry — final client catalogue pending.]',
    category: 'bracelets',
    subcategory: 'Cuff Bracelets',
    quantity: 2,
    price: 520,
    size: 'Adjustable Open Fit [Pending Specs]',
    isActive: true,
    subtitle: 'Sample Craft Entry • Price & Specs Pending',
    formattedPrice: '₹520',
    material: 'Textured craft metal with stone finials',
    stoneDetail: 'Smooth stone pieces [Final material details pending client input]',
    craftFinish: 'Hand-finished open cuff',
    dimensions: 'Dimensions pending final client catalogue',
    isDemonstration: true,
    sku: 'ARH-SMP-008',
    featured: false,
  },
];

export const INITIAL_DEMO_ORDERS: DemoOrder[] = [
  {
    id: 'ord-demo-001',
    orderNumber: 'ARH-2026-8192',
    createdAt: '2026-10-24T14:30:00.000Z',
    customerId: 'acc-demo-1',
    customerEmail: 'sample.supporter@example.com',
    shippingAddress: {
      fullName: 'Sample Supporter [Demo]',
      email: 'sample.supporter@example.com',
      phone: '+91 90000 00001',
      addressLine1: 'Sample Street Address Line 1',
      city: 'Sample City',
      state: 'Sample State',
      pincode: '600001',
      deliveryNotes: 'Sample demonstration record.',
    },
    items: [
      {
        productId: 'prod-sunburst-stone-ring',
        productName: 'Handcrafted Sunburst Stone Ring [Sample]',
        productImage: '/images/craft/ring.jpg',
        price: 450,
        quantity: 1,
        selectedSize: 'Adjustable / Standard Band [Pending Specs]',
        category: 'rings',
        sku: 'ARH-SMP-001',
      },
    ],
    subtotal: 450,
    deliveryCharge: 200,
    grandTotal: 650,
    policyAcknowledged: true,
    policyAcknowledgedAt: '2026-10-24T14:30:00.000Z',
    status: 'Processing',
    paymentStatus: 'Verified',
    paymentSubmission: {
      referenceId: 'DEMO-UTR-819200',
      submittedAt: '2026-10-24T14:35:00.000Z',
    },
    paymentVerification: {
      status: 'Verified',
      verifiedBy: 'Initiative Admin',
      verifiedById: 'admin-demo-1',
      verifiedAt: '2026-10-24T15:00:00.000Z',
      history: [
        {
          previousStatus: 'Verification Pending',
          newStatus: 'Verified',
          adminName: 'Initiative Admin',
          adminId: 'admin-demo-1',
          timestamp: '2026-10-24T15:00:00.000Z',
          reason: 'Sample demonstration verification.',
        },
      ],
    },
    statusHistory: [
      {
        status: 'Pending Payment',
        timestamp: '2026-10-24T14:30:00.000Z',
        note: 'Sample demonstration order placed.',
      },
      {
        previousStatus: 'Pending Payment',
        status: 'Confirmed',
        timestamp: '2026-10-24T15:00:00.000Z',
        adminName: 'Initiative Admin',
        note: 'Payment verified in sample dataset.',
      },
      {
        previousStatus: 'Confirmed',
        status: 'Processing',
        timestamp: '2026-10-24T16:00:00.000Z',
        adminName: 'Initiative Admin',
        note: 'Assigned for careful hand-packing.',
      },
    ],
    isDemonstration: true,
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    clientName: 'Supporter Note [Pending Client Approval]',
    location: 'Sample City',
    occasion: 'Craft Supporter',
    craftPiece: 'Handcrafted Stone Ring [Sample]',
    quote:
      'Placeholder reflection: awaiting approved supporter testimonials from the Aarha Jewels team before publication.',
    date: 'Pending Approval',
    rating: 5,
  },
  {
    id: 'test-2',
    clientName: 'Community Supporter [Pending Client Approval]',
    location: 'Sample City',
    occasion: 'Workshop Supporter',
    craftPiece: 'Woven Stone Bead Bracelet [Sample]',
    quote:
      'Placeholder reflection: real customer and supporter notes will be published here once confirmed by the client.',
    date: 'Pending Approval',
    rating: 5,
  },
  {
    id: 'test-3',
    clientName: 'Initiative Supporter [Pending Client Approval]',
    location: 'Sample City',
    occasion: 'Craft Supporter',
    craftPiece: 'Handmade Stone Bead Necklace [Sample]',
    quote:
      'Placeholder reflection: celebrating handmade effort, creativity, and dignity without fabricated reviews.',
    date: 'Pending Approval',
    rating: 5,
  },
];

export const EDITORIAL_STORY = {
  eyebrow: 'Our Story & Purpose',
  heading: 'Every Creation Has a Story',
  paragraphOne:
    'Aarha Jewels brings creativity and social purpose together through handmade craftwork. Each piece reflects the time, attention, and individual expression involved in making something by hand.',
  paragraphTwo:
    'Our products are created by people with disabilities and children with intellectual or developmental disabilities through creative, hands-on activities. In our workshops, colourful stone beads, small stone pieces, cords, and threads are thoughtfully selected, threaded, and assembled by hand into distinctive jewellery and craft accessories.',
  ctaText: 'Explore Our Creations',
  image: '/images/craft/workshop_original.jpg',
};

export const EDITORIAL_PROGRAMS = {
  eyebrow: 'Phase 2 Preview • Creative Activities',
  heading: 'Fostering creativity, participation, and expression through hands-on craft sessions.',
  description:
    'Discover our creative craft sessions, bead-threading circles, and hands-on activities where participants create colourful stone-bead jewellery and accessories.',
  programs: [
    {
      title: 'Stone Bead Threading & Arranging',
      summary:
        'Hands-on craft sessions where participants select colourful stone beads, explore patterns, and assemble necklaces and bracelets.',
    },
    {
      title: 'Creative Craft Circles',
      summary:
        'Collaborative workshop spaces focused on hands-on assembly, tactile exploration of materials, and personal expression.',
    },
    {
      title: 'Workshop Materials & Continuity',
      summary:
        'Sustaining ongoing access to beads, threads, cords, and craft tools that support creative participation.',
    },
  ],
  ctaText: 'Workshop Overview (Phase 2)',
  image: '/images/craft/hero_banner.jpg',
};

export const EDITORIAL_IMPACT = {
  eyebrow: 'Impact & Social Purpose',
  heading: 'Creativity with a Purpose',
  description:
    'Discover the people and creative activities behind our handmade creations, and learn about the social purpose that inspires this initiative.',
  pillars: [
    {
      label: 'Handmade with Care',
      detail:
        'Every piece involves bead selection, threading, arranging, and assembling by hand, celebrating patient effort and individual creative choice.',
    },
    {
      label: 'Dignity & Creative Participation',
      detail:
        'Hands-on craft sessions provide an engaging space where people with disabilities and children with intellectual or developmental disabilities participate through creative activity.',
    },
    {
      label: 'Sustaining Creative Sessions',
      detail:
        'Purchases support workshop materials, beads, cords, and the continuation of these purposeful community craft activities.',
    },
  ],
  image: '/images/craft/necklace.jpg',
};

export const EDITORIAL_GIFT_CARDS = {
  eyebrow: 'Phase 2 Feature • The Gift of Purpose',
  heading: 'Share the joy of handmade craft and purposeful creation.',
  description:
    'A thoughtful way to share our handmade stone-bead jewellery and craft pieces while supporting community craft sessions. Gift vouchers are scheduled for Phase 2 activation.',
  denominations: [500, 1000, 2500, 5000],
  ctaText: 'Gift Card Preview (Phase 2)',
  image: '/images/craft/bracelet.jpg',
};

export const POLICIES_DATA: Record<PolicyKey, PolicyContent> = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    eyebrow: 'Care & Logistics',
    lastUpdated: 'Pending Final Client Review',
    clientReviewNotice:
      'Client Confirmation Pending: Final shipping coverage, domestic courier rates (provisional ₹200 shown), and dispatch timelines await official client approval.',
    sections: [
      {
        heading: '1. Careful Packaging & Dispatch',
        body: 'Each Aarha Jewels handmade piece is packaged carefully using protective materials prior to dispatch. Exact courier partners and service coverage will be finalized with the client before launch.',
      },
      {
        heading: '2. Processing & Delivery Timelines',
        body: 'Orders move into Processing only after manual payment verification is confirmed by our team. Estimated dispatch and transit timeframes are pending final commercial confirmation.',
        bullets: [
          'Order confirmation begins once manual payment is verified.',
          'Provisional delivery fee shown in demo mode: ₹200 (subject to client confirmation).',
          'Tracking details will be shared in your account order view once shipped.',
        ],
      },
    ],
  },
  cancellation: {
    title: 'Order & Cancellation Policy',
    eyebrow: 'Handmade Order Terms',
    lastUpdated: 'Pending Final Client Review',
    clientReviewNotice:
      'Client Confirmation Pending: Final cancellation window and legal wording require client and legal sign-off.',
    sections: [
      {
        heading: '1. Cancellation Conditions for Handmade Creations',
        body: 'Because each piece is crafted and packed carefully in small workshop batches, orders confirmed for processing are subject to strict cancellation restrictions.',
      },
      {
        heading: '2. Natural Handmade Variations',
        body: 'Every creation is assembled by hand using stone beads, small stone pieces, and craft cords. Subtle differences in bead shade, shape, and texture are authentic traits of handmade craftwork rather than defects.',
      },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    eyebrow: 'Support & Resolution',
    lastUpdated: 'Pending Final Client Review',
    clientReviewNotice:
      'Client Confirmation Pending: Return eligibility window, transit-damage reporting SLA, and refund turnaround require official client approval.',
    sections: [
      {
        heading: '1. Return Eligibility',
        body: 'Return eligibility rules (such as transit damage or incorrect item received) are awaiting formal client confirmation before commercial launch.',
      },
      {
        heading: '2. Transit Damage Reporting',
        body: 'If a consignment arrives damaged during transit, customers should preserve the packaging, take clear photographs, and contact support with their order number for assessment.',
      },
      {
        heading: '3. Refund Procedure',
        body: 'Where a refund or replacement is approved by the Aarha Jewels team, status updates are recorded directly on the customer order record (`Refunded`). Refund processing timelines will be specified upon client confirmation.',
      },
    ],
  },
  privacy: {
    title: 'Privacy & Data Protection Policy',
    eyebrow: 'Supporter Confidentiality',
    lastUpdated: 'Pending Final Client Review',
    clientReviewNotice:
      'Client Confirmation Pending: Legal entity name, data retention duration, and privacy contact require formal client review.',
    sections: [
      {
        heading: '1. Information Collected',
        body: 'We collect only the account and delivery information necessary to authenticate your account, verify manual payments, and fulfil your handmade orders.',
      },
      {
        heading: '2. Local Storage vs. Production Database',
        body: 'In this pre-launch build, account, cart, and order records are stored locally in your browser without connecting an external database. In production, customer data will be stored in a secured database with row-level access controls.',
      },
      {
        heading: '3. Confidentiality',
        body: 'Customer contact details, addresses, and payment verification proofs are never sold or shared with unrelated third parties.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    eyebrow: 'Platform Guidelines',
    lastUpdated: 'Pending Final Client Review',
    clientReviewNotice:
      'Client Confirmation Pending: Legal business name, jurisdiction, and final commercial terms require legal counsel review.',
    sections: [
      {
        heading: '1. Handmade Craft Products',
        body: 'Aarha Jewels offers handmade stone-bead jewellery and craft accessories. Product descriptions and dimensions are presented transparently; natural handmade variations are expected.',
      },
      {
        heading: '2. Account & Manual Payment Verification',
        body: 'Placing an order requires an authenticated customer account. Orders remain in Pending Payment status until payment proof/reference is reviewed and verified by an authorized administrator.',
      },
      {
        heading: '3. Pre-Launch Demonstration Notice',
        body: 'Until live backend services and official client payment details are connected, orders and payment references entered here operate in local browser demonstration mode.',
      },
    ],
  },
  grievance: {
    title: 'Contact & Grievance Information',
    eyebrow: 'Customer Care & Escalation',
    lastUpdated: 'Pending Final Client Review',
    clientReviewNotice:
      'Client Confirmation Pending: Official business address, customer care email, phone/WhatsApp number, and Grievance Officer contact must be supplied by the client.',
    sections: [
      {
        heading: '1. Customer Support Channels',
        body: 'Customers may submit enquiries through the website Contact form, view order status in their Account dashboard, or contact the official support email/WhatsApp once confirmed by the client.',
        bullets: [
          'Legal Business Name: [Pending Client Confirmation]',
          'Official Workshop / Business Address: [Pending Client Confirmation]',
          'Customer Support Email: [Pending Client Confirmation]',
          'Support Phone / WhatsApp: [Pending Client Confirmation]',
        ],
      },
      {
        heading: '2. Grievance Redressal Contact',
        body: 'Details of the designated grievance contact person and response timeframe will be published here prior to live production launch.',
      },
    ],
  },
};
