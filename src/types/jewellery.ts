export type ProductCategory = 'rings' | 'necklaces' | 'earrings' | 'bracelets';

/**
 * Agreed 8 Core Product Model Fields:
 * 1. Product name
 * 2. Product image
 * 3. Description
 * 4. Category
 * 5. Subcategory
 * 6. Quantity (Stock units)
 * 7. Price (in INR)
 * 8. Size (default size or size specification)
 */
export interface JewelleryProduct {
  id: string;
  name: string;               // 1. Product name
  primaryImage: string;       // 2. Product image
  description: string;        // 3. Description
  category: ProductCategory;  // 4. Category
  subcategory: string;        // 5. Subcategory
  quantity: number;           // 6. Quantity / Stock available
  price: number;              // 7. Price in INR
  size: string;               // 8. Size (e.g., 'Size 6 (US)', '18 Inch', 'Standard')

  // Supplementary Craft & Specification Attributes
  subtitle?: string;
  formattedPrice?: string;
  secondaryImage?: string;
  material?: string;
  gemstone?: string;
  dimensions?: string;
  karatage?: string;
  availableSizes?: string[];
  isDemonstration: boolean;
  sku?: string;
  featured?: boolean;
}

export interface JewelleryCollection {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface CartItem {
  product: JewelleryProduct;
  quantity: number;
  selectedSize?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  isPhase2?: boolean;
  hasDropdown?: boolean;
}

export type DemoOrderStatus =
  | 'Pending Payment'
  | 'Pending Confirmation'
  | 'Atelier Processing'
  | 'Dispatched (Armoured Transit)'
  | 'Delivered'
  | 'Cancelled by Atelier'
  | 'Reservation Expired';

export interface CustomerAccount {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  createdAt: string;
  savedCart?: CartItem[];
}

export interface DemoOrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  selectedSize?: string;
  category?: string;
}

export interface DemoOrderShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  deliveryNotes?: string;
}

export interface DemoOrderStatusHistoryItem {
  status: DemoOrderStatus;
  timestamp: string;
  note?: string;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerId?: string;
  customerEmail?: string;
  shippingAddress: DemoOrderShippingAddress;
  items: DemoOrderItem[];
  subtotal: number;
  deliveryCharge: number; // Configurable (default ₹200 pending client confirmation)
  grandTotal: number;
  policyAcknowledged: boolean; // Confirmed no-cancellation / bespoke terms
  status: DemoOrderStatus;
  statusHistory: DemoOrderStatusHistoryItem[];
  reservationExpiresAt?: string; // ISO string 15 minutes after creation for temporary stock lock
  paymentStatus?: 'Pending (Simulated)' | 'Completed (Simulated)' | 'Expired (Simulated)';
  isDemonstration: true;
}

export type PolicyKey = 'shipping' | 'cancellation' | 'privacy' | 'terms';

export interface PolicyContent {
  title: string;
  eyebrow: string;
  lastUpdated: string;
  clientReviewNotice?: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
}

export interface CatalogueImportRow {
  name: string;
  primaryImage: string;
  description: string;
  category: string;
  subcategory: string;
  quantity: number;
  price: number;
  size: string;
  material?: string;
  gemstone?: string;
  karatage?: string;
}

export interface CatalogueImportRowResult {
  rowNumber: number;
  data: Partial<CatalogueImportRow>;
  isValid: boolean;
  isDuplicate: boolean;
  errors: string[];
  warnings: string[];
}

export interface CatalogueImportResult {
  totalRows: number;
  validRows: number;
  invalidRows: number;
  duplicateRows: number;
  rowResults: CatalogueImportRowResult[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  location: string;
  occasion: string;
  heirloomPiece: string;
  quote: string;
  date: string;
  rating: number;
}
