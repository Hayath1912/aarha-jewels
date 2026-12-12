/**
 * Aarha Jewels — Future Backend Adapter Interfaces
 *
 * Boundary Notice:
 * During this phase, live external connections (Supabase, Resend, external payment APIs)
 * remain intentionally disconnected. These interfaces specify the exact contracts for
 * production integration without rewriting frontend UI components.
 */

import {
  JewelleryProduct,
  DemoOrder,
  DemoOrderStatus,
  DemoOrderShippingAddress,
  CartItem,
  PaymentSubmission,
  CustomerEnquiry,
  EnquiryStatus,
} from '../types/jewellery';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';

export interface IProductCatalogueRepository {
  fetchCatalogue(includeArchived?: boolean): Promise<JewelleryProduct[]>;
  fetchProductById(id: string): Promise<JewelleryProduct | null>;
  createProduct(product: Omit<JewelleryProduct, 'id'>): Promise<JewelleryProduct>;
  updateProduct(id: string, updates: Partial<JewelleryProduct>): Promise<JewelleryProduct>;
  archiveProduct(id: string): Promise<JewelleryProduct>;
  updateStock(id: string, quantityChange: number): Promise<JewelleryProduct>;
  bulkImportCatalogue(rows: Omit<JewelleryProduct, 'id'>[]): Promise<{ importedCount: number; errors: string[] }>;
}

export interface IOrderRepository {
  createOrder(payload: {
    customerId: string;
    customerEmail: string;
    shippingAddress: DemoOrderShippingAddress;
    items: CartItem[];
    subtotal: number;
    deliveryCharge: number;
    grandTotal: number;
    policyAcknowledged: boolean;
  }): Promise<DemoOrder>;
  fetchOrdersForCustomer(customerId: string): Promise<DemoOrder[]>;
  fetchAllOrdersAsAdmin(): Promise<DemoOrder[]>;
  submitPaymentProof(orderId: string, submission: PaymentSubmission): Promise<DemoOrder>;
  verifyManualPaymentAsAdmin(orderId: string, decision: 'verify' | 'fail', reason?: string): Promise<DemoOrder>;
  updateOrderStatusAsAdmin(orderId: string, status: DemoOrderStatus, reason?: string): Promise<DemoOrder>;
}

export interface IManualPaymentConfigAdapter {
  getPaymentInstructions(): Promise<{
    isConfigured: boolean;
    qrImageUrl?: string;
    paymentLinkUrl?: string;
    accountLabel: string;
    instructions: string;
  }>;
}

export interface IEnquiryRepository {
  submitEnquiry(payload: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>): Promise<CustomerEnquiry>;
  fetchAllEnquiriesAsAdmin(): Promise<CustomerEnquiry[]>;
  updateEnquiryStatusAsAdmin(id: string, status: EnquiryStatus, adminNote?: string): Promise<CustomerEnquiry>;
}

export interface IEmailNotificationAdapter {
  sendOrderConfirmationEmail(params: {
    recipientEmail: string;
    customerName: string;
    orderNumber: string;
    orderDetails: DemoOrder;
  }): Promise<{ success: boolean; messageId: string }>;
}

export interface IWhatsAppSupportAdapter {
  generateSupportLink(params: {
    phoneDigits?: string;
    inquiryType: 'order' | 'craft' | 'sizing' | 'general';
    orderNumber?: string;
    productName?: string;
  }): { url: string | null; message: string };
}

/**
 * Local Phase 1 WhatsApp Support Link Generator.
 * Returns `url: null` until official WhatsApp Business digits are configured by client,
 * while always returning the formatted copyable message text.
 */
export const localWhatsAppSupport: IWhatsAppSupportAdapter = {
  generateSupportLink({ phoneDigits, inquiryType, orderNumber, productName }) {
    const cleanDigits = (phoneDigits ?? DEFAULT_SITE_CONFIG.whatsappDigits).replace(/[^0-9]/g, '');
    let message = 'Hello Aarha Jewels Team, ';

    if (inquiryType === 'order' && orderNumber) {
      message += `I would like an update regarding my order reference ${orderNumber}.`;
    } else if (inquiryType === 'craft') {
      message += 'I would like to learn more about your handmade stone-bead jewellery and craft sessions.';
    } else if (inquiryType === 'sizing' && productName) {
      message += `I would like guidance on dimensions and material details for "${productName}".`;
    } else {
      message += 'I have a general enquiry about Aarha Jewels handmade creations.';
    }

    return {
      url: cleanDigits.length >= 10 ? `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}` : null,
      message,
    };
  },
};
