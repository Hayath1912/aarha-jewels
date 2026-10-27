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
  'Handmade stone jewellery & craft creations shaped with care — every purchase supports our creative social initiative.';

export const DEFAULT_DELIVERY_CHARGE = 200; // In INR, marked for client confirmation

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Impact & Purpose', href: '#impact' },
  { label: 'Supporters', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const FEATURED_COLLECTIONS: JewelleryCollection[] = [
  {
    id: 'heirloom-necklaces',
    title: 'Handmade Necklaces',
    tagline: 'Hand-Threaded Stone Strands',
    description: 'Carefully threaded stone bead necklaces and colourful strands created through patient hands-on crafting.',
    image: '/images/craft/necklace.jpg',
    itemCount: 18,
  },
  {
    id: 'artisanal-bracelets',
    title: 'Handmade Bracelets',
    tagline: 'Colourful Bead & Cord Bands',
    description: 'Colourful stone bead bracelets and wristbands crafted through creative bead arrangement.',
    image: '/images/craft/bracelet.jpg',
    itemCount: 12,
  },
  {
    id: 'bespoke-earrings',
    title: 'Handcrafted Earrings',
    tagline: 'Colourful Stone Drops',
    description: 'Drop and stud earrings featuring small colourful stone pieces and hand-shaped wire forms.',
    image: '/images/craft/earrings.jpg',
    itemCount: 22,
  },
  {
    id: 'solitaires-rings',
    title: 'Handmade Rings & Bands',
    tagline: 'Small Stone Pieces & Wire',
    description: 'Individually shaped stone rings and crafted bands made through creative hands-on craft sessions.',
    image: '/images/craft/ring.jpg',
    itemCount: 14,
  },
];

/**
 * Core Catalogue: Every product implements the 8 agreed client fields:
 * 1. Product name
 * 2. Product image
 * 3. Description
 * 4. Category
 * 5. Subcategory
 * 6. Quantity (Stock units)
 * 7. Price (in INR)
 * 8. Size
 */
export const DEMO_PRODUCTS: JewelleryProduct[] = [
  {
    id: 'prod-aura-solitaire',
    name: 'Handcrafted Sunburst Stone Ring',
    primaryImage: '/images/craft/ring.jpg',
    secondaryImage: '/images/craft/cluster_ring.jpg',
    description: 'A handmade stone ring featuring a carefully selected polished stone piece in a crafted setting. Each creation carries subtle unique variations from the creative hands that shaped it.',
    category: 'rings',
    subcategory: 'Handcrafted Rings',
    quantity: 6,
    price: 95000,
    size: 'Size 6 (US)',
    availableSizes: ['Size 5 (US)', 'Size 6 (US)', 'Size 7 (US)', 'Size 8 (US)'],
    subtitle: 'Individually Set Stone Piece',
    formattedPrice: '₹95,000',
    material: 'Handcrafted craft setting with stone piece',
    gemstone: 'Polished stone element [Material details awaiting client confirmation]',
    karatage: 'Handmade craft finish',
    dimensions: 'Band size 6 (US) • Setting diameter approx 10mm',
    isDemonstration: true,
    sku: 'ARH-RNG-001',
    featured: true,
  },
  {
    id: 'prod-celestial-choker',
    name: 'Handmade Earth & Stone Strand Necklace',
    primaryImage: '/images/craft/necklace.jpg',
    secondaryImage: '/images/craft/workshop_original.jpg',
    description: 'Colourful stone beads and textured craft beads individually assembled on durable cord. Created through workshops where patience and personal expression shape every strand.',
    category: 'necklaces',
    subcategory: 'Strand Necklaces',
    quantity: 4,
    price: 68000,
    size: '15 Inch + 2 Inch Extender',
    availableSizes: ['14 Inch', '15 Inch + 2 Inch Extender', '18 Inch Princess'],
    subtitle: 'Hand-Threaded Stone Bead Strand',
    formattedPrice: '₹68,000',
    material: 'Hand-threaded durable cord with stone bead accents',
    gemstone: 'Selected stone beads [Material details awaiting client confirmation]',
    karatage: 'Handcrafted cord closure',
    dimensions: 'Length 38cm + 5cm extender link',
    isDemonstration: true,
    sku: 'ARH-NCK-002',
    featured: true,
  },
  {
    id: 'prod-elysian-earrings',
    name: 'Forest Green Stone Drop Earrings',
    primaryImage: '/images/craft/earrings.jpg',
    secondaryImage: '/images/craft/hoop_earrings.jpg',
    description: 'Handmade green stone drops carefully assembled on crafted hooks. Designed and balanced by hand with attention to color and natural form.',
    category: 'earrings',
    subcategory: 'Drop Earrings',
    quantity: 3,
    price: 112000,
    size: 'Drop Length 32mm',
    availableSizes: ['Drop Length 24mm', 'Drop Length 32mm'],
    subtitle: 'Handcrafted Drop Earrings with Green Stone Pieces',
    formattedPrice: '₹1,12,000',
    material: 'Hand-formed wire and stone elements',
    gemstone: 'Shaped green stone pieces [Material details awaiting client confirmation]',
    karatage: 'Handmade earring hooks',
    dimensions: 'Drop length 32mm',
    isDemonstration: true,
    sku: 'ARH-EAR-003',
    featured: true,
  },
  {
    id: 'prod-serenade-bangle',
    name: 'Woven Stone Bead Articulated Bracelet',
    primaryImage: '/images/craft/bracelet.jpg',
    secondaryImage: '/images/craft/workshop_original.jpg',
    description: 'Handcrafted with small stone beads arranged in textured rows along a flexible base. Reflects the rhythm, patience, and tactile joy of hands-on beadwork.',
    category: 'bracelets',
    subcategory: 'Beaded Bracelets',
    quantity: 5,
    price: 145000,
    size: 'Medium (Inner Diameter 58mm)',
    availableSizes: ['Small (54mm)', 'Medium (58mm)', 'Large (62mm)'],
    subtitle: 'Hand-Threaded Multi-Row Stone Bead Bracelet',
    formattedPrice: '₹1,45,000',
    material: 'Flexible craft core with stone bead arrangement',
    gemstone: 'Small stone beads [Material details awaiting client confirmation]',
    karatage: 'Handcrafted closure',
    dimensions: 'Internal diameter approx 58mm',
    isDemonstration: true,
    sku: 'ARH-BRC-004',
    featured: true,
  },
  {
    id: 'prod-mireille-cocktail',
    name: 'Indigo Stone Cluster Ring',
    primaryImage: '/images/craft/cluster_ring.jpg',
    secondaryImage: '/images/craft/ring.jpg',
    description: 'A creative cluster of small blue-toned stone pieces arranged by hand into a balanced floral silhouette. Each stone is individually placed, celebrating the individuality of handmade craft.',
    category: 'rings',
    subcategory: 'Handcrafted Rings',
    quantity: 2,
    price: 185000,
    size: 'Size 7 (US)',
    availableSizes: ['Size 6 (US)', 'Size 7 (US)', 'Size 8 (US)'],
    subtitle: 'Handmade Multi-Stone Craft Ring',
    formattedPrice: '₹1,85,000',
    material: 'Handcrafted craft setting with stone cluster',
    gemstone: 'Blue-tone stone accents [Material details awaiting client confirmation]',
    karatage: 'Hand-finished craft alloy',
    dimensions: 'Cluster span approx 18mm x 14mm',
    isDemonstration: true,
    sku: 'ARH-RNG-005',
    featured: false,
  },
  {
    id: 'prod-lumina-collar',
    name: 'Cascading Multi-Stone Hand-Linked Necklace',
    primaryImage: '/images/craft/necklace.jpg',
    secondaryImage: '/images/craft/hero_banner.jpg',
    description: 'Artfully linked segments holding small graduated stone pieces that rest gently against the neckline. Patiently assembled one link at a time through our creative craft sessions.',
    category: 'necklaces',
    subcategory: 'Handmade Necklaces',
    quantity: 1,
    price: 320000,
    size: '16.5 Inch Collar',
    availableSizes: ['16.5 Inch Collar'],
    subtitle: 'Hand-Linked Stone Bead Necklace',
    formattedPrice: '₹3,20,000',
    material: 'Hand-linked craft structure with stone pieces',
    gemstone: 'Graduated stone elements [Material details awaiting client confirmation]',
    karatage: 'Handmade craft hook clasp',
    dimensions: 'Graduated length approx 42cm',
    isDemonstration: true,
    sku: 'ARH-NCK-006',
    featured: false,
  },
  {
    id: 'prod-soleil-hoops',
    name: 'Textured Stone Embellished Hoop Earrings',
    primaryImage: '/images/craft/hoop_earrings.jpg',
    secondaryImage: '/images/craft/earrings.jpg',
    description: 'Lightweight circular hoops accented with hand-placed small stone elements. An accessible everyday piece showcasing the tactile beauty of handmade details.',
    category: 'earrings',
    subcategory: 'Hoop Earrings',
    quantity: 8,
    price: 48000,
    size: '14mm Diameter',
    availableSizes: ['12mm Petite', '14mm Classic', '18mm Grand'],
    subtitle: 'Handcrafted Stone-Accented Hoop Earrings',
    formattedPrice: '₹48,000',
    material: 'Hand-shaped wire with stone accents',
    gemstone: 'Small stone pieces [Material details awaiting client confirmation]',
    karatage: 'Hand-formed craft clasp',
    dimensions: 'Outer diameter 14mm',
    isDemonstration: true,
    sku: 'ARH-EAR-007',
    featured: false,
  },
  {
    id: 'prod-opaline-cuff',
    name: 'Hand-Formed Textured Cuff with Stone Finials',
    primaryImage: '/images/craft/bracelet.jpg',
    secondaryImage: '/images/craft/workshop_original.jpg',
    description: 'A hand-textured open cuff sculpted by hand and accented with two smoothly polished stone finials. Features an open adjustable fit that can be gently shaped to the wrist.',
    category: 'bracelets',
    subcategory: 'Sculptural Cuffs',
    quantity: 2,
    price: 92000,
    size: 'Adjustable Open Cuff (60mm)',
    availableSizes: ['Adjustable Open Cuff (60mm)'],
    subtitle: 'Handmade Metal Cuff with Twin Stone Accents',
    formattedPrice: '₹92,000',
    material: 'Textured craft metal alloy with stone finials',
    gemstone: 'Smooth stone pieces [Material details awaiting client confirmation]',
    karatage: 'Hand-hammered craft finish',
    dimensions: 'Wire thickness approx 4mm • Opening 28mm',
    isDemonstration: true,
    sku: 'ARH-BRC-008',
    featured: false,
  },
];

export const INITIAL_DEMO_ORDERS: DemoOrder[] = [
  {
    id: 'ord-demo-001',
    orderNumber: 'ARH-2026-8192',
    createdAt: '2026-10-24T14:30:00.000Z',
    shippingAddress: {
      fullName: 'Ananya Varma',
      email: 'ananya.varma@example.com',
      phone: '+91 98470 12345',
      addressLine1: 'Villa 14, Royal Palms Enclave, Panampilly Nagar',
      addressLine2: 'Near Central Park',
      city: 'Kochi',
      state: 'Kerala',
      pincode: '682036',
      deliveryNotes: 'Please call before arrival.',
    },
    items: [
      {
        productId: 'prod-aura-solitaire',
        productName: 'Handcrafted Sunburst Stone Ring',
        productImage: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
        price: 95000,
        quantity: 1,
        selectedSize: 'Size 6 (US)',
        category: 'rings',
      },
    ],
    subtotal: 95000,
    deliveryCharge: 200,
    grandTotal: 95200,
    policyAcknowledged: true,
    status: 'Atelier Processing',
    statusHistory: [
      {
        status: 'Pending Confirmation',
        timestamp: '2026-10-24T14:30:00.000Z',
        note: 'Demonstration inquiry received via website.',
      },
      {
        status: 'Atelier Processing',
        timestamp: '2026-10-24T16:00:00.000Z',
        note: 'Assigned to workshop team for craftsmanship review and packaging.',
      },
    ],
    isDemonstration: true,
  },
  {
    id: 'ord-demo-002',
    orderNumber: 'ARH-2026-9041',
    createdAt: '2026-10-22T09:15:00.000Z',
    shippingAddress: {
      fullName: 'Rohan Mehra',
      email: 'rohan.mehra@example.com',
      phone: '+91 98201 67890',
      addressLine1: 'Apartment 4B, Silver Oak Heights, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      deliveryNotes: 'Deliver during daytime hours.',
    },
    items: [
      {
        productId: 'prod-celestial-choker',
        productName: 'Handmade Earth & Stone Strand Necklace',
        productImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
        price: 68000,
        quantity: 1,
        selectedSize: '15 Inch + 2 Inch Extender',
        category: 'necklaces',
      },
      {
        productId: 'prod-soleil-hoops',
        productName: 'Textured Stone Embellished Hoop Earrings',
        productImage: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=85',
        price: 48000,
        quantity: 1,
        selectedSize: '14mm Diameter',
        category: 'earrings',
      },
    ],
    subtotal: 116000,
    deliveryCharge: 200,
    grandTotal: 116200,
    policyAcknowledged: true,
    status: 'Dispatched (Armoured Transit)',
    statusHistory: [
      {
        status: 'Pending Confirmation',
        timestamp: '2026-10-22T09:15:00.000Z',
        note: 'Demonstration inquiry booked.',
      },
      {
        status: 'Atelier Processing',
        timestamp: '2026-10-22T11:30:00.000Z',
        note: 'Finished careful inspection & protective packaging.',
      },
      {
        status: 'Dispatched (Armoured Transit)',
        timestamp: '2026-10-23T10:00:00.000Z',
        note: 'Handed over to standard domestic courier service for demonstration dispatch.',
      },
    ],
    isDemonstration: true,
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    clientName: 'Supporter Memoir [Client Confirmation Pending]',
    location: 'Kochi, Kerala',
    occasion: 'Handmade Creation Supporter',
    heirloomPiece: 'Handcrafted Sunburst Stone Ring',
    quote:
      'The care and individuality in every piece is unmistakable. Knowing that each creation represents hands-on effort and creative dignity makes wearing it truly meaningful.',
    date: 'August 2026',
    rating: 5,
  },
  {
    id: 'test-2',
    clientName: 'Community Patron [Client Confirmation Pending]',
    location: 'Bengaluru, Karnataka',
    occasion: 'Exhibition Supporter',
    heirloomPiece: 'Woven Stone Bead Articulated Bracelet',
    quote:
      'The texture and rhythm of the hand-strung stone beads feel deeply personal. It is inspiring to see an initiative that connects creative expression with social purpose.',
    date: 'September 2026',
    rating: 5,
  },
  {
    id: 'test-3',
    clientName: 'Initiative Supporter [Client Confirmation Pending]',
    location: 'Mumbai, Maharashtra',
    occasion: 'Workshop Supporter',
    heirloomPiece: 'Handmade Earth & Stone Strand Necklace',
    quote:
      'Every stone element has subtle natural variations that celebrate the maker’s touch. Supporting this creative initiative feels thoughtful and genuine.',
    date: 'October 2026',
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
  ctaText: 'Discover Our Story',
  image: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=1200&q=85',
};

export const EDITORIAL_PROGRAMS = {
  eyebrow: 'Creative Activities & Workshops',
  heading: 'Fostering creativity, participation, and expression through hands-on craft sessions.',
  description:
    'Discover our creative craft sessions, bead threading circles, and hands-on activities where participants create colourful stone-bead jewellery and accessories.',
  programs: [
    {
      title: 'Stone Bead Threading & Arranging',
      summary: 'Hands-on craft sessions where participants select colourful stone beads, explore patterns, and thread necklaces and bracelets.',
    },
    {
      title: 'Creative Craft Circles',
      summary: 'Collaborative workshop spaces focused on hands-on assembly, tactile exploration of materials, and personal expression.',
    },
    {
      title: 'Community Workshop Materials',
      summary: 'Ensuring ongoing access to beads, threads, cords, and craft tools that sustain creative participation.',
    },
  ],
  ctaText: 'Workshop Details [Phase 2]',
  image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=85',
};

export const EDITORIAL_IMPACT = {
  eyebrow: 'Impact & Social Purpose',
  heading: 'Creativity with a Purpose',
  description:
    'Discover the people and creative activities behind our handmade creations, and learn about the social purpose that inspires this initiative.',
  pillars: [
    {
      label: 'Handmade with Care',
      detail: 'Every piece involves bead selection, threading, arranging, and assembling by hand, celebrating patient effort and individual creative choice.',
    },
    {
      label: 'Dignity & Creative Participation',
      detail: 'Hands-on craft sessions provide an engaging space where people with disabilities and children with intellectual or developmental disabilities participate through creative activity.',
    },
    {
      label: 'Sustaining Creative Sessions',
      detail: 'Every purchase directly supports workshop supplies, beads, cords, and the continuation of these purposeful community craft activities.',
    },
  ],
  image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=1200&q=85',
};

export const EDITORIAL_GIFT_CARDS = {
  eyebrow: 'Phase 2 Feature • The Gift of Purpose',
  heading: 'Share the joy of handmade craft and purposeful creation.',
  description:
    'A thoughtful way to share our handmade stone jewellery and craft pieces while directly supporting our community workshops. Gift card sales will activate in Phase 2.',
  denominations: [1000, 2500, 5000, 10000],
  ctaText: 'Gift Card Preview (Phase 2)',
  image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85',
};

export const POLICIES_DATA: Record<PolicyKey, PolicyContent> = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    eyebrow: 'Care & Logistics',
    lastUpdated: 'October 2026',
    clientReviewNotice:
      '*Note for Client Review: The ₹200 flat delivery charge is subject to final commercial confirmation before production activation.',
    sections: [
      {
        heading: '1. Careful Packaging & Domestic Dispatch',
        body: 'Every Aarha Jewels handmade piece is packaged carefully in protective, eco-conscious materials and dispatched through reliable domestic courier services across India.',
      },
      {
        heading: '2. Transit Protection & Delivery Care',
        body: 'We package each creation to protect delicate stone settings during transit. Consignments are tracked, and recipient confirmation is recorded upon delivery.',
      },
      {
        heading: '3. Delivery Timelines & Charges',
        body: 'Ready pieces are dispatched within 3 to 5 business days following order review. A flat delivery fee of ₹200 applies across India (provisional rate awaiting client review).',
        bullets: [
          'Standard domestic delivery: 3-5 transit days across major cities.',
          'Regional delivery: 5-7 transit days depending on destination.',
          'Courier tracking details provided once dispatch is confirmed.',
        ],
      },
    ],
  },
  cancellation: {
    title: 'Handmade Order & No-Cancellation Policy',
    eyebrow: 'Craft Initiative Protocol',
    lastUpdated: 'October 2026',
    clientReviewNotice:
      '*Critical Client Requirement: Strict no-cancellation policy confirmed at client meeting. Legal wording below is prepared for formal client review.',
    sections: [
      {
        heading: '1. Strict No-Cancellation Terms for Handmade Pieces',
        body: 'Because each piece is individually crafted by hand and proceeds are allocated towards creative workshop materials and session planning, Aarha Jewels operates under a strict NO-CANCELLATION policy once an order is placed and confirmed.',
      },
      {
        heading: '2. Natural Variations in Handmade Stone Creations',
        body: 'Our pieces are made using small stone pieces, wire, beads, and craft materials. Subtle variations in stone dimensions, hues, and surface textures are authentic hallmarks of handmade work rather than defects.',
      },
      {
        heading: '3. Transit Damage & Support Resolution',
        body: 'In the unlikely event that a package arrives damaged in transit, the recipient should contact our team within 24 hours with photographs of the packaging and item. We will review and arrange an appropriate repair or replacement.',
        bullets: [
          'No cancellations after order placement.',
          'No cash refunds for change of mind or personal preference.',
          'Subtle handmade variations are natural and celebrated.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Supporter Privacy & Data Policy',
    eyebrow: 'Confidentiality & Care',
    lastUpdated: 'October 2026',
    clientReviewNotice: '*Prepared in accordance with modern data protection standards and client confidentiality guidelines.',
    sections: [
      {
        heading: '1. Confidentiality of Supporter Information',
        body: 'Aarha Jewels holds client and supporter privacy with the utmost respect. We never sell, monetize, or disclose your contact details or order history to third parties.',
      },
      {
        heading: '2. Data Usage & Local Demonstration Handling',
        body: 'Information entered into this demonstration platform is preserved locally within your browser storage solely for customer journey testing. In live production, secured databases will protect delivery coordinates.',
      },
      {
        heading: '3. Digital Communications',
        body: 'We communicate exclusively through verified channels regarding order status and initiative updates that you have requested.',
      },
    ],
  },
  terms: {
    title: 'Terms of Purchase & Initiative Information',
    eyebrow: 'Guidelines & Disclaimers',
    lastUpdated: 'October 2026',
    clientReviewNotice: '*Subject to final legal counsel verification by Aarha Jewels.',
    sections: [
      {
        heading: '1. Handcrafted Stone & Craft Materials',
        body: 'Our jewellery and craft accessories are created by hand using small pieces of stones, beads, and craft materials. As each item is crafted individually, subtle variations in stone dimensions, color nuance, and surface texture are natural characteristics of handmade work.',
      },
      {
        heading: '2. Demonstration Nature of Current Website',
        body: 'This website is currently operating in local demonstration mode. Orders placed through this interface are recorded as test inquiries in local storage for user experience evaluation and do not trigger financial debits or binding commercial contracts.',
      },
      {
        heading: '3. Initiative Purpose & Creative Community',
        body: 'Aarha Jewels operates as a social-impact initiative. Every purchase contributes towards sustaining ongoing creative workshops, materials, and community craft participation.',
      },
    ],
  },
};

