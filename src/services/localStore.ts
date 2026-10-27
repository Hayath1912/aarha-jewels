import {
  JewelleryProduct,
  DemoOrder,
  DemoOrderStatus,
  CartItem,
  DemoOrderShippingAddress,
  CustomerAccount,
} from '../types/jewellery';
import {
  DEMO_PRODUCTS,
  INITIAL_DEMO_ORDERS,
  DEFAULT_DELIVERY_CHARGE,
} from '../data/aarhaJewelsData';

const PRODUCTS_KEY = 'aarha_jewels_products_v4';
const ORDERS_KEY = 'aarha_jewels_demo_orders_v3';
const CART_KEY = 'aarha_jewels_cart_v2';
const ACCOUNTS_KEY = 'aarha_jewels_accounts_v2';
const CURRENT_CUSTOMER_KEY = 'aarha_jewels_current_customer_v2';

// Helper to format currency
export function formatCurrencyINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

/**
 * Products Local Store
 */
export const localProductStore = {
  getProducts(): JewelleryProduct[] {
    try {
      const stored = localStorage.getItem(PRODUCTS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read products from localStorage, falling back to seed data', e);
    }
    // Seed initial products
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEMO_PRODUCTS));
    return DEMO_PRODUCTS;
  },

  saveProducts(products: JewelleryProduct[]): void {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products to localStorage', e);
    }
  },

  addProduct(newProduct: Omit<JewelleryProduct, 'id'>): JewelleryProduct {
    const products = this.getProducts();
    const id = `prod-custom-${Date.now()}`;
    const productWithId: JewelleryProduct = {
      ...newProduct,
      id,
      formattedPrice: formatCurrencyINR(newProduct.price),
      isDemonstration: true,
      sku: newProduct.sku || `ARH-ATELIER-${Math.floor(100 + Math.random() * 900)}`,
    };
    const updated = [productWithId, ...products];
    this.saveProducts(updated);
    return productWithId;
  },

  updateProduct(id: string, updates: Partial<JewelleryProduct>): JewelleryProduct | null {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const existing = products[index];
    const newPrice = updates.price !== undefined ? updates.price : existing.price;
    const updatedProduct: JewelleryProduct = {
      ...existing,
      ...updates,
      price: newPrice,
      formattedPrice: formatCurrencyINR(newPrice),
    };

    products[index] = updatedProduct;
    this.saveProducts(products);
    return updatedProduct;
  },

  deleteProduct(id: string): boolean {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;
    this.saveProducts(filtered);
    return true;
  },

  adjustStock(id: string, delta: number): JewelleryProduct | null {
    const products = this.getProducts();
    const target = products.find((p) => p.id === id);
    if (!target) return null;
    const nextQty = Math.max(0, target.quantity + delta);
    return this.updateProduct(id, { quantity: nextQty });
  },
};

/**
 * Customer Account Local Store
 */
export const localAccountStore = {
  getAccounts(): CustomerAccount[] {
    try {
      const stored = localStorage.getItem(ACCOUNTS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse accounts from localStorage', e);
    }
    return [
      {
        id: 'acc-demo-1',
        fullName: 'Radhika Varma',
        email: 'radhika.varma@example.com',
        phone: '+91 98470 12345',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        savedCart: [],
      },
    ];
  },

  saveAccounts(accounts: CustomerAccount[]): void {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {
      console.error('Failed to save accounts to localStorage', e);
    }
  },

  getCurrentCustomer(): CustomerAccount | null {
    try {
      const stored = localStorage.getItem(CURRENT_CUSTOMER_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to parse current customer', e);
    }
    return null;
  },

  setCurrentCustomer(customer: CustomerAccount | null): void {
    try {
      if (customer) {
        localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(customer));
      } else {
        localStorage.removeItem(CURRENT_CUSTOMER_KEY);
      }
    } catch (e) {
      console.error('Failed to update current customer', e);
    }
  },

  register(data: {
    fullName: string;
    email: string;
    phone?: string;
  }): { success: boolean; customer?: CustomerAccount; error?: string } {
    const trimmedEmail = data.email.trim().toLowerCase();
    const accounts = this.getAccounts();

    const existing = accounts.find((a) => a.email.toLowerCase() === trimmedEmail);
    if (existing) {
      // Set as logged in if account already exists
      this.setCurrentCustomer(existing);
      return { success: true, customer: existing };
    }

    const newCustomer: CustomerAccount = {
      id: `acc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      fullName: data.fullName.trim(),
      email: trimmedEmail,
      phone: data.phone?.trim() || '',
      createdAt: new Date().toISOString(),
      savedCart: [],
    };

    const updated = [newCustomer, ...accounts];
    this.saveAccounts(updated);
    this.setCurrentCustomer(newCustomer);
    return { success: true, customer: newCustomer };
  },

  login(email: string): { success: boolean; customer?: CustomerAccount; error?: string } {
    const trimmedEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();
    const customer = accounts.find((a) => a.email.toLowerCase() === trimmedEmail);

    if (!customer) {
      // For smooth demonstration, auto-create account if not found
      return this.register({
        fullName: trimmedEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email: trimmedEmail,
      });
    }

    this.setCurrentCustomer(customer);
    return { success: true, customer };
  },

  updateSavedCart(customerId: string, cart: CartItem[]): void {
    const accounts = this.getAccounts();
    const index = accounts.findIndex((a) => a.id === customerId);
    if (index !== -1) {
      accounts[index] = { ...accounts[index], savedCart: cart };
      this.saveAccounts(accounts);
      const current = this.getCurrentCustomer();
      if (current && current.id === customerId) {
        this.setCurrentCustomer({ ...current, savedCart: cart });
      }
    }
  },

  logout(): void {
    this.setCurrentCustomer(null);
  },
};

/**
 * Orders Local Store (Demonstration Orders)
 */
export const localOrderStore = {
  getOrders(): DemoOrder[] {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read orders from localStorage, using initial demo orders', e);
    }
    localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_DEMO_ORDERS));
    return INITIAL_DEMO_ORDERS;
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
    customer?: CustomerAccount | null;
  }): DemoOrder {
    const orders = this.getOrders();
    const orderSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ARH-2026-${orderSuffix}`;
    const id = `ord-demo-${Date.now()}`;
    const deliveryCharge = params.deliveryCharge ?? DEFAULT_DELIVERY_CHARGE;
    const grandTotal = params.subtotal + deliveryCharge;
    const createdAt = new Date().toISOString();
    // 15-minute temporary reservation window
    const reservationExpiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    const newOrder: DemoOrder = {
      id,
      orderNumber,
      createdAt,
      customerId: params.customer?.id,
      customerEmail: params.customer?.email || params.shippingAddress.email,
      shippingAddress: params.shippingAddress,
      items: params.cartItems.map((ci) => ({
        productId: ci.product.id,
        productName: ci.product.name,
        productImage: ci.product.primaryImage,
        price: ci.product.price,
        quantity: ci.quantity,
        selectedSize: ci.selectedSize || ci.product.size,
        category: ci.product.category,
      })),
      subtotal: params.subtotal,
      deliveryCharge,
      grandTotal,
      policyAcknowledged: params.policyAcknowledged,
      status: 'Pending Payment',
      statusHistory: [
        {
          status: 'Pending Payment',
          timestamp: createdAt,
          note: 'Demonstration inquiry placed with 15-minute temporary stock reservation (Pending Payment).',
        },
      ],
      reservationExpiresAt,
      paymentStatus: 'Pending (Simulated)',
      isDemonstration: true,
    };

    const updated = [newOrder, ...orders];
    this.saveOrders(updated);

    // Decrement stock in local catalogue for ordered items (simulated reservation hold)
    params.cartItems.forEach((ci) => {
      localProductStore.adjustStock(ci.product.id, -ci.quantity);
    });

    return newOrder;
  },

  expireReservation(orderId: string): DemoOrder | null {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return null;

    const existing = orders[index];
    if (existing.status !== 'Pending Payment') return existing;

    // Release mock reserved stock back to catalogue
    existing.items.forEach((item) => {
      localProductStore.adjustStock(item.productId, item.quantity);
    });

    const updatedOrder: DemoOrder = {
      ...existing,
      status: 'Reservation Expired',
      paymentStatus: 'Expired (Simulated)',
      statusHistory: [
        ...existing.statusHistory,
        {
          status: 'Reservation Expired',
          timestamp: new Date().toISOString(),
          note: '15-minute stock reservation expired. Reserved handcrafted pieces returned to available stock.',
        },
      ],
    };

    orders[index] = updatedOrder;
    this.saveOrders(orders);
    return updatedOrder;
  },

  confirmPayment(orderId: string): DemoOrder | null {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return null;

    const existing = orders[index];
    const updatedOrder: DemoOrder = {
      ...existing,
      status: 'Atelier Processing',
      paymentStatus: 'Completed (Simulated)',
      statusHistory: [
        ...existing.statusHistory,
        {
          status: 'Atelier Processing',
          timestamp: new Date().toISOString(),
          note: 'Payment verified (simulated). Transferred to workshop production.',
        },
      ],
    };

    orders[index] = updatedOrder;
    this.saveOrders(orders);
    return updatedOrder;
  },

  linkGuestOrderToCustomer(orderId: string, customerId: string, customerEmail: string): DemoOrder | null {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return null;

    const existing = orders[index];
    const updatedOrder: DemoOrder = {
      ...existing,
      customerId,
      customerEmail,
      statusHistory: [
        ...existing.statusHistory,
        {
          status: existing.status,
          timestamp: new Date().toISOString(),
          note: `Demonstration order linked to newly registered patron account (${customerEmail}).`,
        },
      ],
    };

    orders[index] = updatedOrder;
    this.saveOrders(orders);
    return updatedOrder;
  },

  updateOrderStatus(
    orderId: string,
    newStatus: DemoOrderStatus,
    adminNote?: string
  ): DemoOrder | null {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return null;

    const existing = orders[index];
    const historyItem = {
      status: newStatus,
      timestamp: new Date().toISOString(),
      note: adminNote || `Status updated to ${newStatus} by Atelier Concierge.`,
    };

    const updatedOrder: DemoOrder = {
      ...existing,
      status: newStatus,
      statusHistory: [...existing.statusHistory, historyItem],
    };

    orders[index] = updatedOrder;
    this.saveOrders(orders);
    return updatedOrder;
  },
};

/**
 * Cart Local Store
 */
export const localCartStore = {
  getCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(CART_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse cart from localStorage', e);
    }
    // Clean initial cart for guest shopping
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
 * Full State Reset Utility (for QA & Client Demonstration)
 */
export function resetDemonstrationState(): void {
  try {
    localStorage.removeItem(PRODUCTS_KEY);
    localStorage.removeItem(ORDERS_KEY);
    localStorage.removeItem(CART_KEY);
    localStorage.removeItem(ACCOUNTS_KEY);
    localStorage.removeItem(CURRENT_CUSTOMER_KEY);
  } catch (e) {
    console.error('Failed to clear localStorage keys', e);
  }
}
