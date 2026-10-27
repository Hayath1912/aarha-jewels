/**
 * Aarha Jewels — Future Backend Adapter Interfaces
 * 
 * Strict Integration Protocol:
 * During Phase 1, all live external connections (Supabase, Razorpay, Resend, Firebase)
 * are strictly prohibited. These TypeScript interfaces establish the exact contracts that
 * future production services will satisfy, allowing seamless plug-in replacement of
 * the current `localStore.ts` implementations without rewriting frontend UI components.
 */

import {
  JewelleryProduct,
  DemoOrder,
  DemoOrderStatus,
  DemoOrderShippingAddress,
  CartItem,
} from '../types/jewellery';

/**
 * 1. Product & Catalogue Repository Interface (Future Supabase / Database Integration)
 */
export interface IProductCatalogueRepository {
  fetchCatalogue(): Promise<JewelleryProduct[]>;
  fetchProductById(id: string): Promise<JewelleryProduct | null>;
  createProduct(product: Omit<JewelleryProduct, 'id'>): Promise<JewelleryProduct>;
  updateProduct(id: string, updates: Partial<JewelleryProduct>): Promise<JewelleryProduct>;
  deleteProduct(id: string): Promise<boolean>;
  updateStock(id: string, quantityChange: number): Promise<JewelleryProduct>;
  bulkImportCatalogue(rows: Omit<JewelleryProduct, 'id'>[]): Promise<{ importedCount: number; errors: string[] }>;
}

/**
 * 2. Order Management Repository Interface (Future Supabase Orders & Concierge Service)
 */
export interface IOrderRepository {
  createOrder(payload: {
    shippingAddress: DemoOrderShippingAddress;
    items: CartItem[];
    subtotal: number;
    deliveryCharge: number;
    grandTotal: number;
    policyAcknowledged: boolean;
  }): Promise<DemoOrder>;
  fetchOrders(): Promise<DemoOrder[]>;
  fetchOrderById(orderId: string): Promise<DemoOrder | null>;
  updateOrderStatus(orderId: string, status: DemoOrderStatus, note?: string): Promise<DemoOrder>;
}

/**
 * 3. Payment Gateway Adapter Interface (Future Razorpay Integration)
 */
export interface IPaymentGatewayAdapter {
  createPaymentOrder(params: {
    amountInPaise: number; // e.g., ₹95,000 = 9500000 paise
    currency: 'INR';
    receiptId: string;
    notes?: Record<string, string>;
  }): Promise<{
    razorpayOrderId: string;
    currency: string;
    amount: number;
  }>;

  verifyPaymentSignature(params: {
    razorpayPaymentId: string;
    razorpayOrderId: string;
    razorpaySignature: string;
  }): Promise<{ isVerified: boolean; transactionReference: string }>;
}

/**
 * 4. Transactional Messaging & Email Adapter Interface (Future Resend Integration)
 */
export interface IEmailNotificationAdapter {
  sendOrderConfirmationEmail(params: {
    recipientEmail: string;
    customerName: string;
    orderNumber: string;
    orderDetails: DemoOrder;
  }): Promise<{ success: boolean; messageId: string }>;

  sendAdminOrderAlert(params: {
    orderNumber: string;
    customerName: string;
    grandTotal: number;
  }): Promise<{ success: boolean }>;
}

/**
 * 5. Official WhatsApp Concierge Integration (Future WhatsApp Cloud API)
 */
export interface IWhatsAppConciergeAdapter {
  generateConciergeLink(params: {
    phone?: string;
    inquiryType: 'order' | 'bespoke' | 'sizing' | 'general';
    orderNumber?: string;
    productName?: string;
  }): string;
}

/**
 * Phase 1 Mock Concierge Link Generator
 * Creates verified `wa.me` links with prefilled, luxury-formatted message text.
 */
export const mockWhatsAppConcierge: IWhatsAppConciergeAdapter = {
  generateConciergeLink({ inquiryType, orderNumber, productName }) {
    // Official number awaiting client formal verification; standard initiative placeholder
    const atelierPhone = '919847012345';
    let message = 'Greetings Aarha Jewels Initiative, ';

    if (inquiryType === 'order' && orderNumber) {
      message += `I would like to inquire about my handmade order inquiry ${orderNumber}.`;
    } else if (inquiryType === 'bespoke') {
      message += 'I am interested in learning about your handmade stone creations and community workshops.';
    } else if (inquiryType === 'sizing' && productName) {
      message += `I would like guidance on sizing, materials, and craft details for the ${productName}.`;
    } else {
      message += 'I would like to inquire about your handmade stone jewellery pieces and creative social initiative.';
    }

    return `https://wa.me/${atelierPhone}?text=${encodeURIComponent(message)}`;
  },
};
