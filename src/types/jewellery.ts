export type ProductCategory = 'rings' | 'necklaces' | 'earrings' | 'bracelets' | 'craft-accessories';

/**
 * Core Product Model Fields + Phase 1 Availability & Soft-Archive Controls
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
  size: string;               // 8. Dimensions / Size specification

  // Availability & Archive Controls (never hard-delete ordered products)
  isActive: boolean;
  archivedAt?: string;

  // Supplementary Craft & Specification Attributes
  subtitle?: string;
  formattedPrice?: string;
  secondaryImage?: string;
  material?: string;
  stoneDetail?: string;
  /** @deprecated Kept for legacy CSV/stored object compatibility; prefer stoneDetail */
  gemstone?: string;
  dimensions?: string;
  craftFinish?: string;
  /** @deprecated Kept for legacy CSV/stored object compatibility; prefer craftFinish */
  karatage?: string;
  /** Only populated when client catalogue explicitly supplies product variants/sizes */
  availableSizes?: string[];
  isDemonstration: boolean;
  sku?: string;
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface JewelleryCollection {
  id: string;
  categoryKey: ProductCategory;
  title: string;
  tagline: string;
  description: string;
  image: string;
}

export interface CartItem {
  product: JewelleryProduct;
  quantity: number;
  selectedSize?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  route?: '/' | '/shop';
}

/**
 * Confirmed Phase 1 Order Statuses
 */
export type DemoOrderStatus =
  | 'Pending Payment'
  | 'Payment Failed'
  | 'Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'
  | 'Refunded';

export type PaymentVerificationStatus =
  | 'Awaiting Payment'
  | 'Verification Pending'
  | 'Verified'
  | 'Failed';

export interface PaymentSubmission {
  referenceId: string;
  proofDataUrl?: string;
  proofFileName?: string;
  submittedAt: string;
  customerNotes?: string;
}

export interface PaymentVerificationRecord {
  status: PaymentVerificationStatus;
  verifiedBy?: string;
  verifiedById?: string;
  verifiedAt?: string;
  reason?: string;
  history: {
    previousStatus: PaymentVerificationStatus;
    newStatus: PaymentVerificationStatus;
    adminName: string;
    adminId: string;
    timestamp: string;
    reason?: string;
  }[];
}

export interface CustomerAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export type UserRole = 'customer' | 'admin';

export interface CustomerAccount {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  passwordHash?: string;
  role: UserRole;
  createdAt: string;
  savedCart?: CartItem[];
  addresses?: CustomerAddress[];
}

export interface DemoOrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  selectedSize?: string;
  category?: string;
  sku?: string;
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
  previousStatus?: DemoOrderStatus;
  status: DemoOrderStatus;
  timestamp: string;
  adminId?: string;
  adminName?: string;
  reason?: string;
  note?: string;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerId: string;
  customerEmail: string;
  shippingAddress: DemoOrderShippingAddress;
  items: DemoOrderItem[];
  subtotal: number;
  deliveryCharge: number;
  grandTotal: number;
  policyAcknowledged: boolean;
  policyAcknowledgedAt?: string;
  status: DemoOrderStatus;
  statusHistory: DemoOrderStatusHistoryItem[];
  paymentStatus: PaymentVerificationStatus;
  paymentSubmission?: PaymentSubmission;
  paymentVerification?: PaymentVerificationRecord;
  isDemonstration: boolean;
}

export type PolicyKey =
  | 'shipping'
  | 'cancellation'
  | 'returns'
  | 'privacy'
  | 'terms'
  | 'grievance';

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
  sku?: string;
  name: string;
  primaryImage: string;
  description: string;
  category: string;
  subcategory: string;
  quantity: number;
  price: number;
  size: string;
  material?: string;
  stoneDetail?: string;
  craftFinish?: string;
  isActive?: boolean;
}

export interface CatalogueImportRowResult {
  rowNumber: number;
  action: 'create' | 'update' | 'skip' | 'invalid';
  existingProductId?: string;
  data: Partial<CatalogueImportRow>;
  isValid: boolean;
  isDuplicate: boolean;
  errors: string[];
  warnings: string[];
  selected: boolean;
}

export interface CatalogueImportSummary {
  createdCount: number;
  updatedCount: number;
  skippedCount: number;
  errorCount: number;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  location: string;
  occasion: string;
  craftPiece: string;
  quote: string;
  date: string;
  rating: number;
}

export type EnquiryStatus = 'New' | 'In Progress' | 'Resolved';

export interface CustomerEnquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  adminNote?: string;
}

export interface SiteRuntimeConfig {
  paymentConfigured: boolean;
  paymentQrImageUrl: string;
  paymentLinkUrl: string;
  paymentAccountLabel: string;
  paymentInstructions: string;
  deliveryChargeInr: number;
  shippingCoverageNote: string;
  businessName: string;
  businessAddress: string;
  supportEmail: string;
  supportPhone: string;
  whatsappDigits: string;
  grievanceContact: string;
}
