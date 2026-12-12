import {
  JewelleryProduct,
  DemoOrder,
  DemoOrderStatus,
  CartItem,
  DemoOrderShippingAddress,
  CustomerAccount,
  CustomerAddress,
  PaymentSubmission,
  CustomerEnquiry,
  EnquiryStatus,
  SiteRuntimeConfig,
  PolicyKey,
  PolicyContent,
} from '../types/jewellery';
import {
  DEMO_PRODUCTS,
  INITIAL_DEMO_ORDERS,
  DEFAULT_DELIVERY_CHARGE,
  POLICIES_DATA,
} from '../data/aarhaJewelsData';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';
import {
  AdminActor,
  applyOrderStatusTransition,
  applyPaymentVerificationDecision,
} from './orderLifecycle';

const PRODUCTS_KEY = 'aarha_jewels_products_v5';
const ORDERS_KEY = 'aarha_jewels_orders_v4';
const CART_KEY = 'aarha_jewels_cart_v3';
const ACCOUNTS_KEY = 'aarha_jewels_accounts_v3';
const CURRENT_CUSTOMER_KEY = 'aarha_jewels_current_customer_v3';
const ENQUIRIES_KEY = 'aarha_jewels_enquiries_v1';
const SITE_CONFIG_KEY = 'aarha_jewels_site_config_v1';
const POLICIES_OVERRIDE_KEY = 'aarha_jewels_policies_v1';
const RESET_TOKENS_KEY = 'aarha_jewels_reset_tokens_v1';

export function formatCurrencyINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

/**
 * Browser Web Crypto SHA-256 salted password hashing (for local pre-Supabase auth only).
 */
export async function hashPassword(password: string, existingSalt?: string): Promise<string> {
  const salt =
    existingSalt ||
    Array.from(crypto.getRandomValues(new Uint8Array(12)))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}::${password}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${salt}$${hashHex}`;
}

export async function verifyPassword(password: string, storedHash?: string): Promise<boolean> {
  if (!storedHash || !storedHash.includes('$')) return false;
  const [salt] = storedHash.split('$');
  const candidate = await hashPassword(password, salt);
  return candidate === storedHash;
}

/**
 * Products Store (with soft-archive support)
 */
export const localProductStore = {
  getProducts(includeArchived = true): JewelleryProduct[] {
    let list: JewelleryProduct[] = [];
    try {
      const stored = localStorage.getItem(PRODUCTS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          list = parsed.map((p) => ({
            ...p,
            isActive: p.isActive !== false,
          }));
        }
      }
    } catch (e) {
      console.warn('Could not read products from localStorage, falling back to seed data', e);
    }

    if (list.length === 0) {
      list = DEMO_PRODUCTS.map((p) => ({ ...p, isActive: p.isActive !== false }));
      try {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
      } catch {
        // ignore storage quota errors
      }
    }

    return includeArchived ? list : list.filter((p) => p.isActive !== false);
  },

  saveProducts(products: JewelleryProduct[]): void {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products to localStorage', e);
    }
  },

  addProduct(newProduct: Omit<JewelleryProduct, 'id'>): JewelleryProduct {
    const products = this.getProducts(true);
    const id = `prod-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date().toISOString();
    const productWithId: JewelleryProduct = {
      ...newProduct,
      id,
      isActive: newProduct.isActive !== false,
      formattedPrice: formatCurrencyINR(newProduct.price),
      isDemonstration: true,
      sku: newProduct.sku?.trim() || `ARH-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: now,
      updatedAt: now,
    };
    const updated = [productWithId, ...products];
    this.saveProducts(updated);
    return productWithId;
  },

  updateProduct(id: string, updates: Partial<JewelleryProduct>): JewelleryProduct | null {
    const products = this.getProducts(true);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const existing = products[index];
    const newPrice = updates.price !== undefined ? updates.price : existing.price;
    const nextIsActive = updates.isActive !== undefined ? updates.isActive : existing.isActive;

    const updatedProduct: JewelleryProduct = {
      ...existing,
      ...updates,
      isActive: nextIsActive,
      archivedAt: nextIsActive ? undefined : updates.archivedAt || existing.archivedAt || new Date().toISOString(),
      price: newPrice,
      formattedPrice: formatCurrencyINR(newPrice),
      updatedAt: new Date().toISOString(),
    };

    products[index] = updatedProduct;
    this.saveProducts(products);
    return updatedProduct;
  },

  archiveProduct(id: string): JewelleryProduct | null {
    return this.updateProduct(id, { isActive: false, archivedAt: new Date().toISOString() });
  },

  restoreProduct(id: string): JewelleryProduct | null {
    return this.updateProduct(id, { isActive: true, archivedAt: undefined });
  },

  deleteProductIfUnordered(id: string): { deleted: boolean; archivedInstead?: boolean; reason?: string } {
    const orders = localOrderStore.getAllOrders();
    const appearsInOrder = orders.some((o) => o.items.some((it) => it.productId === id));
    if (appearsInOrder) {
      this.archiveProduct(id);
      return {
        deleted: false,
        archivedInstead: true,
        reason: 'Product appears in historical orders and was archived instead of permanently deleted.',
      };
    }

    const products = this.getProducts(true);
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) {
      return { deleted: false, reason: 'Product not found.' };
    }
    this.saveProducts(filtered);
    return { deleted: true };
  },

  adjustStock(id: string, delta: number): JewelleryProduct | null {
    const products = this.getProducts(true);
    const target = products.find((p) => p.id === id);
    if (!target) return null;
    const nextQty = Math.max(0, target.quantity + delta);
    return this.updateProduct(id, { quantity: nextQty });
  },
};

/**
 * Customer & Admin Account Local Store (strict password verification & role separation)
 */
export const localAccountStore = {
  getAccounts(): CustomerAccount[] {
    try {
      const stored = localStorage.getItem(ACCOUNTS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed.map((a) => ({
            ...a,
            role: a.role === 'admin' ? 'admin' : 'customer',
            addresses: Array.isArray(a.addresses) ? a.addresses : [],
          }));
        }
      }
    } catch (e) {
      console.warn('Failed to parse accounts from localStorage', e);
    }

    const seeded: CustomerAccount[] = [
      {
        id: 'acc-demo-1',
        fullName: 'Sample Supporter [Demo]',
        email: 'sample.supporter@example.com',
        phone: '+91 90000 00001',
        role: 'customer',
        createdAt: '2026-10-01T10:00:00.000Z',
        savedCart: [],
        addresses: [
          {
            id: 'addr-demo-1',
            label: 'Home',
            fullName: 'Sample Supporter [Demo]',
            phone: '+91 90000 00001',
            addressLine1: 'Sample Street Address Line 1',
            city: 'Sample City',
            state: 'Sample State',
            pincode: '600001',
            isDefault: true,
          },
        ],
      },
    ];
    this.saveAccounts(seeded);
    return seeded;
  },

  saveAccounts(accounts: CustomerAccount[]): void {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {
      console.error('Failed to save accounts to localStorage', e);
    }
  },

  hasAnyAdmin(): boolean {
    return this.getAccounts().some((a) => a.role === 'admin');
  },

  getCurrentAccount(): CustomerAccount | null {
    try {
      const stored = localStorage.getItem(CURRENT_CUSTOMER_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CustomerAccount;
        // Re-fetch authoritative record from ACCOUNTS_KEY
        const live = this.getAccounts().find((a) => a.id === parsed.id);
        return live || null;
      }
    } catch (e) {
      console.warn('Failed to parse current customer', e);
    }
    return null;
  },

  setCurrentAccount(account: CustomerAccount | null): void {
    try {
      if (account) {
        // Store session reference without passwordHash
        const { passwordHash: _omitted, ...safeSession } = account;
        localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(safeSession));
      } else {
        localStorage.removeItem(CURRENT_CUSTOMER_KEY);
      }
    } catch (e) {
      console.error('Failed to update current customer', e);
    }
  },

  async registerCustomer(data: {
    fullName: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<{ success: boolean; customer?: CustomerAccount; error?: string }> {
    const trimmedEmail = data.email.trim().toLowerCase();
    if (!data.fullName.trim()) return { success: false, error: 'Full name is required.' };
    if (!trimmedEmail) return { success: false, error: 'Email address is required.' };
    if (data.password.length < 8) {
      return { success: false, error: 'Password must be at least 8 characters.' };
    }

    const accounts = this.getAccounts();
    const existing = accounts.find((a) => a.email.toLowerCase() === trimmedEmail);
    if (existing) {
      return {
        success: false,
        error: 'An account with this email already exists. Please sign in instead.',
      };
    }

    const passwordHash = await hashPassword(data.password);
    const newCustomer: CustomerAccount = {
      id: `acc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      fullName: data.fullName.trim(),
      email: trimmedEmail,
      phone: data.phone?.trim() || '',
      passwordHash,
      role: 'customer',
      createdAt: new Date().toISOString(),
      savedCart: [],
      addresses: [],
    };

    this.saveAccounts([newCustomer, ...accounts]);
    this.setCurrentAccount(newCustomer);
    return { success: true, customer: newCustomer };
  },

  async setupInitialAdmin(data: {
    fullName: string;
    email: string;
    password: string;
  }): Promise<{ success: boolean; admin?: CustomerAccount; error?: string }> {
    if (this.hasAnyAdmin()) {
      return {
        success: false,
        error: 'An administrator account already exists. Please sign in with your administrator credentials.',
      };
    }
    const trimmedEmail = data.email.trim().toLowerCase();
    if (!data.fullName.trim() || !trimmedEmail || data.password.length < 8) {
      return { success: false, error: 'Name, valid email, and password (8+ chars) are required.' };
    }

    const accounts = this.getAccounts();
    if (accounts.some((a) => a.email.toLowerCase() === trimmedEmail)) {
      return { success: false, error: 'This email is already registered as a customer account.' };
    }

    const passwordHash = await hashPassword(data.password);
    const newAdmin: CustomerAccount = {
      id: `admin-${Date.now()}`,
      fullName: data.fullName.trim(),
      email: trimmedEmail,
      role: 'admin',
      passwordHash,
      createdAt: new Date().toISOString(),
      savedCart: [],
      addresses: [],
    };

    this.saveAccounts([newAdmin, ...accounts]);
    this.setCurrentAccount(newAdmin);
    return { success: true, admin: newAdmin };
  },

  async login(
    email: string,
    password: string,
    requiredRole?: 'customer' | 'admin'
  ): Promise<{ success: boolean; customer?: CustomerAccount; error?: string }> {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { success: false, error: 'Email and password are required.' };
    }

    const accounts = this.getAccounts();
    const account = accounts.find((a) => a.email.toLowerCase() === trimmedEmail);
    if (!account) {
      return { success: false, error: 'Invalid email or password.' };
    }

    if (!account.passwordHash) {
      return {
        success: false,
        error: 'This sample account does not have a password configured. Please register a new account or reset password.',
      };
    }

    const valid = await verifyPassword(password, account.passwordHash);
    if (!valid) {
      return { success: false, error: 'Invalid email or password.' };
    }

    if (requiredRole === 'admin' && account.role !== 'admin') {
      return {
        success: false,
        error: 'Access denied. Administrator permissions are required for this portal.',
      };
    }

    this.setCurrentAccount(account);
    return { success: true, customer: account };
  },

  requestPasswordReset(email: string): { success: boolean; demoCode?: string; error?: string } {
    const trimmedEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();
    const exists = accounts.some((a) => a.email.toLowerCase() === trimmedEmail);
    if (!exists) {
      return { success: false, error: 'No account found with that email address.' };
    }
    const demoCode = String(Math.floor(100000 + Math.random() * 900000));
    try {
      const tokens = JSON.parse(localStorage.getItem(RESET_TOKENS_KEY) || '{}');
      tokens[trimmedEmail] = { code: demoCode, expiresAt: Date.now() + 15 * 60 * 1000 };
      localStorage.setItem(RESET_TOKENS_KEY, JSON.stringify(tokens));
    } catch {
      // ignore
    }
    return { success: true, demoCode };
  },

  async resetPasswordWithCode(
    email: string,
    code: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> {
    const trimmedEmail = email.trim().toLowerCase();
    if (newPassword.length < 8) {
      return { success: false, error: 'New password must be at least 8 characters.' };
    }

    let tokens: Record<string, { code: string; expiresAt: number }> = {};
    try {
      tokens = JSON.parse(localStorage.getItem(RESET_TOKENS_KEY) || '{}');
    } catch {
      tokens = {};
    }

    const entry = tokens[trimmedEmail];
    if (!entry || entry.code !== code.trim() || Date.now() > entry.expiresAt) {
      return { success: false, error: 'Invalid or expired verification code.' };
    }

    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.email.toLowerCase() === trimmedEmail);
    if (idx === -1) {
      return { success: false, error: 'Account not found.' };
    }

    accounts[idx] = {
      ...accounts[idx],
      passwordHash: await hashPassword(newPassword),
    };
    this.saveAccounts(accounts);

    delete tokens[trimmedEmail];
    try {
      localStorage.setItem(RESET_TOKENS_KEY, JSON.stringify(tokens));
    } catch {
      // ignore
    }
    return { success: true };
  },

  async changePassword(
    accountId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> {
    if (newPassword.length < 8) {
      return { success: false, error: 'New password must be at least 8 characters.' };
    }
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === accountId);
    if (idx === -1) return { success: false, error: 'Account not found.' };

    const account = accounts[idx];
    if (account.passwordHash) {
      const ok = await verifyPassword(currentPassword, account.passwordHash);
      if (!ok) return { success: false, error: 'Current password is incorrect.' };
    }

    accounts[idx] = {
      ...account,
      passwordHash: await hashPassword(newPassword),
    };
    this.saveAccounts(accounts);
    this.setCurrentAccount(accounts[idx]);
    return { success: true };
  },

  updateProfile(accountId: string, updates: { fullName: string; phone?: string }): CustomerAccount | null {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === accountId);
    if (idx === -1) return null;

    const updated: CustomerAccount = {
      ...accounts[idx],
      fullName: updates.fullName.trim() || accounts[idx].fullName,
      phone: updates.phone !== undefined ? updates.phone.trim() : accounts[idx].phone,
    };
    accounts[idx] = updated;
    this.saveAccounts(accounts);
    if (this.getCurrentAccount()?.id === accountId) {
      this.setCurrentAccount(updated);
    }
    return updated;
  },

  saveAddresses(accountId: string, addresses: CustomerAddress[]): CustomerAccount | null {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === accountId);
    if (idx === -1) return null;

    const updated: CustomerAccount = {
      ...accounts[idx],
      addresses,
    };
    accounts[idx] = updated;
    this.saveAccounts(accounts);
    if (this.getCurrentAccount()?.id === accountId) {
      this.setCurrentAccount(updated);
    }
    return updated;
  },

  updateSavedCart(customerId: string, cart: CartItem[]): void {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === customerId);
    if (idx !== -1) {
      accounts[idx] = { ...accounts[idx], savedCart: cart };
      this.saveAccounts(accounts);
      const current = this.getCurrentAccount();
      if (current && current.id === customerId) {
        this.setCurrentAccount(accounts[idx]);
      }
    }
  },

  logout(): void {
    this.setCurrentAccount(null);
  },
};

/**
 * Orders Store (strict ownership filtering + manual payment proof + validated status lifecycle)
 */
export const localOrderStore = {
  getAllOrders(): DemoOrder[] {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Could not read orders from localStorage', e);
    }
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_DEMO_ORDERS));
    } catch {
      // ignore
    }
    return INITIAL_DEMO_ORDERS;
  },

  getOrdersForCustomer(customer: CustomerAccount | null): DemoOrder[] {
    if (!customer) return [];
    const all = this.getAllOrders();
    return all.filter((o) => o.customerId === customer.id);
  },

  saveOrders(orders: DemoOrder[]): void {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  },

  createOrder(params: {
    shippingAddress: DemoOrderShippingAddress;
    cartItems: CartItem[];
    subtotal: number;
    deliveryCharge?: number;
    policyAcknowledged: boolean;
    customer: CustomerAccount;
  }): DemoOrder {
    const orders = this.getAllOrders();
    const orderSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ARH-2026-${orderSuffix}`;
    const id = `ord-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const deliveryCharge = params.deliveryCharge ?? DEFAULT_DELIVERY_CHARGE;
    const grandTotal = params.subtotal + deliveryCharge;
    const createdAt = new Date().toISOString();

    const newOrder: DemoOrder = {
      id,
      orderNumber,
      createdAt,
      customerId: params.customer.id,
      customerEmail: params.customer.email,
      shippingAddress: params.shippingAddress,
      items: params.cartItems.map((ci) => ({
        productId: ci.product.id,
        productName: ci.product.name,
        productImage: ci.product.primaryImage,
        price: ci.product.price,
        quantity: ci.quantity,
        selectedSize: ci.selectedSize || ci.product.size,
        category: ci.product.category,
        sku: ci.product.sku,
      })),
      subtotal: params.subtotal,
      deliveryCharge,
      grandTotal,
      policyAcknowledged: params.policyAcknowledged,
      policyAcknowledgedAt: createdAt,
      status: 'Pending Payment',
      paymentStatus: 'Awaiting Payment',
      paymentVerification: {
        status: 'Awaiting Payment',
        history: [],
      },
      statusHistory: [
        {
          status: 'Pending Payment',
          timestamp: createdAt,
          note: 'Order placed. Awaiting manual payment & proof submission.',
        },
      ],
      isDemonstration: true,
    };

    this.saveOrders([newOrder, ...orders]);

    // Decrement stock cleanly
    params.cartItems.forEach((ci) => {
      localProductStore.adjustStock(ci.product.id, -ci.quantity);
    });

    return newOrder;
  },

  submitPaymentProof(orderId: string, customerId: string, submission: PaymentSubmission): { order?: DemoOrder; error?: string } {
    const orders = this.getAllOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return { error: 'Order not found.' };

    const existing = orders[index];
    if (existing.customerId !== customerId) {
      return { error: 'Unauthorized: You can only submit payment details for your own orders.' };
    }
    if (existing.status !== 'Pending Payment' && existing.status !== 'Payment Failed') {
      return { error: `Payment proof cannot be submitted while order is "${existing.status}".` };
    }

    const updatedOrder: DemoOrder = {
      ...existing,
      status: 'Pending Payment',
      paymentStatus: 'Verification Pending',
      paymentSubmission: submission,
      paymentVerification: {
        ...(existing.paymentVerification || { status: 'Verification Pending', history: [] }),
        status: 'Verification Pending',
      },
      statusHistory: [
        ...existing.statusHistory,
        {
          status: 'Pending Payment',
          timestamp: submission.submittedAt,
          note: `Customer submitted payment reference "${submission.referenceId}"${submission.proofFileName ? ` with proof (${submission.proofFileName})` : ''}. Pending admin verification.`,
        },
      ],
    };

    orders[index] = updatedOrder;
    this.saveOrders(orders);
    return { order: updatedOrder };
  },

  verifyPaymentAsAdmin(
    orderId: string,
    decision: 'verify' | 'fail',
    actor: AdminActor,
    reason?: string
  ): { order?: DemoOrder; error?: string } {
    const orders = this.getAllOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return { error: 'Order not found.' };

    const res = applyPaymentVerificationDecision(orders[index], decision, actor, reason);
    if (res.error || !res.order) return { error: res.error };

    orders[index] = res.order;
    this.saveOrders(orders);
    return { order: res.order };
  },

  updateOrderStatusAsAdmin(
    orderId: string,
    newStatus: DemoOrderStatus,
    actor: AdminActor,
    reason?: string
  ): { order?: DemoOrder; error?: string } {
    const orders = this.getAllOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return { error: 'Order not found.' };

    const prevStatus = orders[index].status;
    const res = applyOrderStatusTransition(orders[index], newStatus, actor, reason);
    if (res.error || !res.order) return { error: res.error };

    // Release stock back if transitioning into Cancelled from a non-cancelled/non-refunded state
    if (newStatus === 'Cancelled' && prevStatus !== 'Cancelled' && prevStatus !== 'Refunded') {
      res.order.items.forEach((item) => {
        localProductStore.adjustStock(item.productId, item.quantity);
      });
    }

    orders[index] = res.order;
    this.saveOrders(orders);
    return { order: res.order };
  },
};

/**
 * Guest Cart Local Store
 */
export const localCartStore = {
  getCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(CART_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse cart from localStorage', e);
    }
    return [];
  },

  saveCart(cart: CartItem[]): void {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  },

  clearCart(): void {
    try {
      localStorage.removeItem(CART_KEY);
    } catch (e) {
      console.error('Failed to clear cart in localStorage', e);
    }
  },
};

/**
 * Customer Enquiries Store
 */
export const localEnquiryStore = {
  getEnquiries(): CustomerEnquiry[] {
    try {
      const stored = localStorage.getItem(ENQUIRIES_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to read enquiries', e);
    }
    return [];
  },

  addEnquiry(data: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>): CustomerEnquiry {
    const list = this.getEnquiries();
    const created: CustomerEnquiry = {
      ...data,
      id: `enq-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(ENQUIRIES_KEY, JSON.stringify([created, ...list]));
    } catch (e) {
      console.error('Failed to save enquiry', e);
    }
    return created;
  },

  updateEnquiry(id: string, status: EnquiryStatus, adminNote?: string): CustomerEnquiry | null {
    const list = this.getEnquiries();
    const idx = list.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], status, adminNote: adminNote ?? list[idx].adminNote };
    try {
      localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to update enquiry', e);
    }
    return list[idx];
  },
};

/**
 * Site Runtime Config & Policy Overrides Store (for Admin Config UI)
 */
export const localSiteConfigStore = {
  getConfig(): SiteRuntimeConfig {
    try {
      const stored = localStorage.getItem(SITE_CONFIG_KEY);
      if (stored) {
        return { ...DEFAULT_SITE_CONFIG, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Failed to read site config', e);
    }
    return DEFAULT_SITE_CONFIG;
  },

  saveConfig(config: SiteRuntimeConfig): SiteRuntimeConfig {
    try {
      localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(config));
    } catch (e) {
      console.error('Failed to save site config', e);
    }
    return config;
  },

  getPolicies(): Record<PolicyKey, PolicyContent> {
    try {
      const stored = localStorage.getItem(POLICIES_OVERRIDE_KEY);
      if (stored) {
        return { ...POLICIES_DATA, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Failed to read policy overrides', e);
    }
    return POLICIES_DATA;
  },

  savePolicy(key: PolicyKey, content: PolicyContent): Record<PolicyKey, PolicyContent> {
    const all = this.getPolicies();
    const updated = { ...all, [key]: content };
    try {
      localStorage.setItem(POLICIES_OVERRIDE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save policy override', e);
    }
    return updated;
  },
};

/**
 * Full Demonstration State Reset (Preserves admin session only if requested; resets catalogue/orders/cart)
 */
export function resetDemonstrationState(): void {
  try {
    localStorage.removeItem(PRODUCTS_KEY);
    localStorage.removeItem(ORDERS_KEY);
    localStorage.removeItem(CART_KEY);
    localStorage.removeItem(ENQUIRIES_KEY);
    localStorage.removeItem(SITE_CONFIG_KEY);
    localStorage.removeItem(POLICIES_OVERRIDE_KEY);
  } catch (e) {
    console.error('Failed to clear localStorage keys', e);
  }
}
