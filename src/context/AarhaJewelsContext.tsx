import React, { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
import {
  JewelleryProduct,
  CartItem,
  DemoOrder,
  DemoOrderStatus,
  DemoOrderShippingAddress,
  CustomerAccount,
  PolicyKey,
} from '../types/jewellery';
import {
  localProductStore,
  localOrderStore,
  localCartStore,
  localAccountStore,
  resetDemonstrationState,
} from '../services/localStore';
import { DEFAULT_DELIVERY_CHARGE } from '../data/aarhaJewelsData';

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'error' | 'warning';
}

export type ViewState = 'home' | 'shop' | 'admin';

interface AarhaJewelsContextType {
  // Navigation & View State
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (cat: string) => void;

  // Products
  products: JewelleryProduct[];
  refreshProducts: () => void;
  addProduct: (product: Omit<JewelleryProduct, 'id'>) => JewelleryProduct;
  updateProduct: (id: string, updates: Partial<JewelleryProduct>) => JewelleryProduct | null;
  deleteProduct: (id: string) => boolean;
  adjustProductStock: (id: string, delta: number) => JewelleryProduct | null;
  bulkImportProducts: (items: Omit<JewelleryProduct, 'id'>[]) => number;

  // Cart
  cartItems: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: JewelleryProduct, quantity?: number, selectedSize?: string) => boolean;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, quantity: number) => boolean;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;

  // Checkout & Orders
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  activeConfirmedOrder: DemoOrder | null;
  setActiveConfirmedOrder: (order: DemoOrder | null) => void;
  isOrderHistoryOpen: boolean;
  setIsOrderHistoryOpen: (open: boolean) => void;
  demoOrders: DemoOrder[];
  placeDemoOrder: (params: {
    shippingAddress: DemoOrderShippingAddress;
    policyAcknowledged: boolean;
    deliveryCharge?: number;
  }) => DemoOrder | null;
  updateDemoOrderStatus: (orderId: string, status: DemoOrderStatus, note?: string) => void;
  expirePendingReservation: (orderId: string) => void;
  confirmPaymentVerification: (orderId: string) => void;

  // Customer Accounts & Auth
  currentCustomer: CustomerAccount | null;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'signin' | 'register';
  setAuthModalMode: (mode: 'signin' | 'register') => void;
  authPrefill: { email?: string; fullName?: string; phone?: string; pendingOrderId?: string };
  openAuthModal: (mode?: 'signin' | 'register', prefill?: { email?: string; fullName?: string; phone?: string; pendingOrderId?: string }) => void;
  login: (email: string) => { success: boolean; error?: string };
  register: (data: { fullName: string; email: string; phone?: string; linkOrderId?: string }) => { success: boolean; error?: string };
  logout: () => void;

  // Policies & Modals
  activeProductModal: JewelleryProduct | null;
  setActiveProductModal: (product: JewelleryProduct | null) => void;
  activePolicyModal: PolicyKey | null;
  setActivePolicyModal: (policy: PolicyKey | null) => void;
  isWhatsAppModalOpen: boolean;
  setIsWhatsAppModalOpen: (open: boolean) => void;
  whatsAppInquiryDetails: { type: 'order' | 'bespoke' | 'sizing' | 'general'; title?: string; ref?: string };
  openWhatsAppModal: (details?: { type: 'order' | 'bespoke' | 'sizing' | 'general'; title?: string; ref?: string }) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  isGiftCardModalOpen: boolean;
  setIsGiftCardModalOpen: (open: boolean) => void;

  // Testing & Reset
  resetAllDemonstrationData: () => void;

  // Toasts
  toasts: Toast[];
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'error' | 'warning') => void;
  removeToast: (id: string) => void;
}

const AarhaJewelsContext = createContext<AarhaJewelsContextType | undefined>(undefined);

export const AarhaJewelsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & View
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Products
  const [products, setProducts] = useState<JewelleryProduct[]>(() => localProductStore.getProducts());

  const refreshProducts = useCallback(() => {
    setProducts(localProductStore.getProducts());
  }, []);

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>(() => localCartStore.getCart());
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync cart with localCartStore
  useEffect(() => {
    localCartStore.saveCart(cartItems);
  }, [cartItems]);

  // Orders
  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(() => localOrderStore.getOrders());
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeConfirmedOrder, setActiveConfirmedOrder] = useState<DemoOrder | null>(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);

  // Customer Account & Authentication
  const [currentCustomer, setCurrentCustomer] = useState<CustomerAccount | null>(() => localAccountStore.getCurrentCustomer());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register'>('signin');
  const [authPrefill, setAuthPrefill] = useState<{ email?: string; fullName?: string; phone?: string; pendingOrderId?: string }>({});

  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((title: string, message: string, type: 'success' | 'info' | 'error' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const openAuthModal = useCallback(
    (mode: 'signin' | 'register' = 'signin', prefill = {}) => {
      setAuthModalMode(mode);
      setAuthPrefill(prefill);
      setIsAuthModalOpen(true);
    },
    []
  );

  // Safe Cart Merging upon Sign-in / Registration
  const performCartMerge = useCallback(
    (customer: CustomerAccount) => {
      const guestCart = localCartStore.getCart();
      const accountCart = customer.savedCart || [];
      const mergedMap = new Map<string, CartItem>();

      // 1. Add account items first
      accountCart.forEach((item) => {
        const key = `${item.product.id}_${item.selectedSize || 'default'}`;
        mergedMap.set(key, { ...item });
      });

      // 2. Safely merge guest items (sum quantity if matching product + size)
      guestCart.forEach((guestItem) => {
        const key = `${guestItem.product.id}_${guestItem.selectedSize || 'default'}`;
        if (mergedMap.has(key)) {
          const existing = mergedMap.get(key)!;
          existing.quantity += guestItem.quantity;
        } else {
          mergedMap.set(key, { ...guestItem });
        }
      });

      // 3. Revalidate every item against current live catalogue
      const liveProducts = localProductStore.getProducts();
      const validItems: CartItem[] = [];
      let stockAdjusted = false;

      mergedMap.forEach((item) => {
        const liveProd = liveProducts.find((p) => p.id === item.product.id);
        if (!liveProd || liveProd.quantity <= 0) {
          stockAdjusted = true;
          return; // Remove out-of-stock or deleted piece
        }
        const safeQty = Math.min(item.quantity, liveProd.quantity);
        if (safeQty !== item.quantity) {
          stockAdjusted = true;
        }
        validItems.push({
          product: liveProd, // update to latest live price & details
          quantity: safeQty,
          selectedSize: item.selectedSize || liveProd.size,
        });
      });

      setCartItems(validItems);
      localCartStore.saveCart(validItems);
      localAccountStore.updateSavedCart(customer.id, validItems);
      if (stockAdjusted) {
        addToast('Bag Revalidated', 'Quantities adjusted to match current atelier stock.', 'info');
      }
    },
    [addToast]
  );

  const login = useCallback(
    (email: string): { success: boolean; error?: string } => {
      const res = localAccountStore.login(email);
      if (res.success && res.customer) {
        setCurrentCustomer(res.customer);
        performCartMerge(res.customer);
        setIsAuthModalOpen(false);
        addToast('Welcome Back', `Signed in as ${res.customer.fullName}.`, 'success');
        return { success: true };
      }
      return { success: false, error: res.error || 'Failed to sign in.' };
    },
    [performCartMerge, addToast]
  );

  const register = useCallback(
    (data: { fullName: string; email: string; phone?: string; linkOrderId?: string }): { success: boolean; error?: string } => {
      const res = localAccountStore.register(data);
      if (res.success && res.customer) {
        setCurrentCustomer(res.customer);
        performCartMerge(res.customer);
        if (data.linkOrderId) {
          localOrderStore.linkGuestOrderToCustomer(data.linkOrderId, res.customer.id, res.customer.email);
          setDemoOrders(localOrderStore.getOrders());
        }
        setIsAuthModalOpen(false);
        addToast('Account Registered', `Welcome to Aarha Jewels, ${res.customer.fullName}.`, 'success');
        return { success: true };
      }
      return { success: false, error: res.error || 'Could not register account.' };
    },
    [performCartMerge, addToast]
  );

  const logout = useCallback(() => {
    localAccountStore.logout();
    setCurrentCustomer(null);
    addToast('Signed Out', 'You have been signed out. Guest shopping remains active.', 'info');
  }, [addToast]);

  // Stock Reservation Lifecycle & Auto-expiry
  const expirePendingReservation = useCallback(
    (orderId: string) => {
      const updated = localOrderStore.expireReservation(orderId);
      if (updated) {
        setDemoOrders(localOrderStore.getOrders());
        refreshProducts();
        addToast('Reservation Expired', `Order ${updated.orderNumber} 15-minute stock hold has expired. Stock released.`, 'warning');
      }
    },
    [refreshProducts, addToast]
  );

  const confirmPaymentVerification = useCallback(
    (orderId: string) => {
      const updated = localOrderStore.confirmPayment(orderId);
      if (updated) {
        setDemoOrders(localOrderStore.getOrders());
        addToast('Payment Verified (Simulated)', `Order ${updated.orderNumber} confirmed & sent to atelier craft production.`, 'success');
      }
    },
    [addToast]
  );

  // Reservation auto-checker (runs every 30 seconds and on mount)
  useEffect(() => {
    const checkReservations = () => {
      const orders = localOrderStore.getOrders();
      const now = new Date().getTime();
      let hadChanges = false;
      orders.forEach((o) => {
        if (o.status === 'Pending Payment' && o.reservationExpiresAt) {
          const expiryTime = new Date(o.reservationExpiresAt).getTime();
          if (now >= expiryTime) {
            localOrderStore.expireReservation(o.id);
            hadChanges = true;
          }
        }
      });
      if (hadChanges) {
        setDemoOrders(localOrderStore.getOrders());
        refreshProducts();
      }
    };

    checkReservations();
    const interval = setInterval(checkReservations, 30000);
    return () => clearInterval(interval);
  }, [refreshProducts]);

  // Modals & Drawers
  const [activeProductModal, setActiveProductModal] = useState<JewelleryProduct | null>(null);
  const [activePolicyModal, setActivePolicyModal] = useState<PolicyKey | null>(null);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [whatsAppInquiryDetails, setWhatsAppInquiryDetails] = useState<{
    type: 'order' | 'bespoke' | 'sizing' | 'general';
    title?: string;
    ref?: string;
  }>({ type: 'general' });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGiftCardModalOpen, setIsGiftCardModalOpen] = useState(false);


  const openWhatsAppModal = useCallback(
    (details?: { type: 'order' | 'bespoke' | 'sizing' | 'general'; title?: string; ref?: string }) => {
      setWhatsAppInquiryDetails(details || { type: 'general' });
      setIsWhatsAppModalOpen(true);
    },
    []
  );

  // Cart Actions with Stock Awareness
  const addToCart = useCallback(
    (product: JewelleryProduct, quantity = 1, selectedSize?: string): boolean => {
      // Re-verify latest stock in store
      const currentProducts = localProductStore.getProducts();
      const latestProd = currentProducts.find((p) => p.id === product.id) || product;

      if (latestProd.quantity <= 0) {
        addToast(
          'Out of Stock',
          `${latestProd.name} is currently allocated. Please request a bespoke commission.`,
          'warning'
        );
        return false;
      }

      let succeeded = true;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.product.id === latestProd.id);
        const currentInCart = existing ? existing.quantity : 0;
        const targetQuantity = currentInCart + quantity;

        if (targetQuantity > latestProd.quantity) {
          addToast(
            'Atelier Stock Limit',
            `Only ${latestProd.quantity} unit(s) available in atelier. Bag adjusted to maximum available.`,
            'warning'
          );
          if (existing) {
            return prev.map((item) =>
              item.product.id === latestProd.id ? { ...item, quantity: latestProd.quantity } : item
            );
          }
          return [...prev, { product: latestProd, quantity: latestProd.quantity, selectedSize: selectedSize || latestProd.size }];
        }

        if (existing) {
          return prev.map((item) =>
            item.product.id === latestProd.id ? { ...item, quantity: targetQuantity } : item
          );
        }

        return [...prev, { product: latestProd, quantity, selectedSize: selectedSize || latestProd.size }];
      });

      if (succeeded) {
        addToast('Added to Shopping Bag', `${latestProd.name} has been added.`, 'success');
        setIsCartOpen(true);
      }
      return true;
    },
    [addToast]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
      addToast('Item Removed', 'Creation removed from your shopping bag.', 'info');
    },
    [addToast]
  );

  const updateCartQty = useCallback(
    (productId: string, quantity: number): boolean => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return true;
      }

      // Check stock
      const currentProducts = localProductStore.getProducts();
      const targetProd = currentProducts.find((p) => p.id === productId);
      if (targetProd && quantity > targetProd.quantity) {
        addToast(
          'Stock Limit Reached',
          `Cannot exceed ${targetProd.quantity} unit(s) available in our atelier.`,
          'warning'
        );
        return false;
      }

      setCartItems((prev) =>
        prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
      );
      return true;
    },
    [removeFromCart, addToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
    localCartStore.clearCart();
  }, []);

  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cartItems]);

  // Order Placement
  const placeDemoOrder = useCallback(
    (params: {
      shippingAddress: DemoOrderShippingAddress;
      policyAcknowledged: boolean;
      deliveryCharge?: number;
    }): DemoOrder | null => {
      if (cartItems.length === 0) {
        addToast('Bag is Empty', 'Please add jewellery creations to your bag before checkout.', 'error');
        return null;
      }

      // Re-verify that stock is available before creating order
      const liveProducts = localProductStore.getProducts();
      for (const item of cartItems) {
        const live = liveProducts.find((p) => p.id === item.product.id);
        if (!live || live.quantity < item.quantity) {
          addToast(
            'Stock Unavailable',
            `${item.product.name} is no longer available in the requested quantity.`,
            'error'
          );
          return null;
        }
      }

      try {
        const order = localOrderStore.createOrder({
          shippingAddress: params.shippingAddress,
          cartItems,
          subtotal: cartTotal,
          deliveryCharge: params.deliveryCharge ?? DEFAULT_DELIVERY_CHARGE,
          policyAcknowledged: params.policyAcknowledged,
          customer: currentCustomer,
        });

        // Update states
        setDemoOrders(localOrderStore.getOrders());
        refreshProducts();
        clearCart();
        setIsCheckoutOpen(false);
        setActiveConfirmedOrder(order);
        addToast(
          'Demonstration Order Placed',
          `Order ${order.orderNumber} initiated with 15-minute temporary reservation.`,
          'success'
        );
        return order;
      } catch (err) {
        console.error('Failed to create demo order', err);
        addToast('Checkout Failed', 'An error occurred creating demonstration order.', 'error');
        return null;
      }
    },
    [cartItems, cartTotal, currentCustomer, clearCart, refreshProducts, addToast]
  );

  const updateDemoOrderStatus = useCallback(
    (orderId: string, status: DemoOrderStatus, note?: string) => {
      const updated = localOrderStore.updateOrderStatus(orderId, status, note);
      if (updated) {
        setDemoOrders(localOrderStore.getOrders());
        addToast('Order Status Updated', `Order ${updated.orderNumber} status changed to "${status}".`, 'info');
      }
    },
    [addToast]
  );

  // Admin Product Operations
  const addProduct = useCallback(
    (productData: Omit<JewelleryProduct, 'id'>): JewelleryProduct => {
      const created = localProductStore.addProduct(productData);
      refreshProducts();
      addToast('Catalogue Updated', `${created.name} added to atelier inventory.`, 'success');
      return created;
    },
    [refreshProducts, addToast]
  );

  const updateProduct = useCallback(
    (id: string, updates: Partial<JewelleryProduct>): JewelleryProduct | null => {
      const updated = localProductStore.updateProduct(id, updates);
      if (updated) {
        refreshProducts();
        addToast('Product Updated', `${updated.name} details saved.`, 'success');
      }
      return updated;
    },
    [refreshProducts, addToast]
  );

  const deleteProduct = useCallback(
    (id: string): boolean => {
      const success = localProductStore.deleteProduct(id);
      if (success) {
        refreshProducts();
        addToast('Product Deleted', 'Piece removed from atelier catalogue.', 'info');
      }
      return success;
    },
    [refreshProducts, addToast]
  );

  const adjustProductStock = useCallback(
    (id: string, delta: number): JewelleryProduct | null => {
      const updated = localProductStore.adjustStock(id, delta);
      if (updated) {
        refreshProducts();
      }
      return updated;
    },
    [refreshProducts]
  );

  const bulkImportProducts = useCallback(
    (items: Omit<JewelleryProduct, 'id'>[]): number => {
      let count = 0;
      items.forEach((it) => {
        localProductStore.addProduct(it);
        count++;
      });
      refreshProducts();
      addToast('Catalogue Imported', `${count} creation(s) successfully imported into atelier catalogue.`, 'success');
      return count;
    },
    [refreshProducts, addToast]
  );

  const resetAllDemonstrationData = useCallback(() => {
    resetDemonstrationState();
    refreshProducts();
    setDemoOrders(localOrderStore.getOrders());
    setCartItems(localCartStore.getCart());
    addToast('State Reset Complete', 'Atelier catalogue and orders returned to initial demonstration state.', 'info');
  }, [refreshProducts, addToast]);

  // Body Scroll Lock for Spatial Consistency
  useEffect(() => {
    const anyModalOpen =
      isCartOpen ||
      isAuthModalOpen ||
      !!activeProductModal ||
      !!activePolicyModal ||
      isCheckoutOpen ||
      !!activeConfirmedOrder ||
      isOrderHistoryOpen ||
      isWhatsAppModalOpen ||
      isSearchOpen ||
      isMobileMenuOpen ||
      isGiftCardModalOpen;

    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [
    isCartOpen,
    isAuthModalOpen,
    activeProductModal,
    activePolicyModal,
    isCheckoutOpen,
    activeConfirmedOrder,
    isOrderHistoryOpen,
    isWhatsAppModalOpen,
    isSearchOpen,
    isMobileMenuOpen,
    isGiftCardModalOpen,
  ]);

  // Global Escape Key Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isAuthModalOpen) setIsAuthModalOpen(false);
        else if (activeProductModal) setActiveProductModal(null);
        else if (activePolicyModal) setActivePolicyModal(null);
        else if (activeConfirmedOrder) setActiveConfirmedOrder(null);
        else if (isCheckoutOpen) setIsCheckoutOpen(false);
        else if (isOrderHistoryOpen) setIsOrderHistoryOpen(false);
        else if (isWhatsAppModalOpen) setIsWhatsAppModalOpen(false);
        else if (isCartOpen) setIsCartOpen(false);
        else if (isSearchOpen) setIsSearchOpen(false);
        else if (isMobileMenuOpen) setIsMobileMenuOpen(false);
        else if (isGiftCardModalOpen) setIsGiftCardModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isAuthModalOpen,
    activeProductModal,
    activePolicyModal,
    activeConfirmedOrder,
    isCheckoutOpen,
    isOrderHistoryOpen,
    isWhatsAppModalOpen,
    isCartOpen,
    isSearchOpen,
    isMobileMenuOpen,
    isGiftCardModalOpen,
  ]);

  return (
    <AarhaJewelsContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        products,
        refreshProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustProductStock,
        bulkImportProducts,
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        cartCount,
        cartTotal,
        isCheckoutOpen,
        setIsCheckoutOpen,
        activeConfirmedOrder,
        setActiveConfirmedOrder,
        isOrderHistoryOpen,
        setIsOrderHistoryOpen,
        demoOrders,
        placeDemoOrder,
        updateDemoOrderStatus,
        expirePendingReservation,
        confirmPaymentVerification,
        currentCustomer,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        authPrefill,
        openAuthModal,
        login,
        register,
        logout,
        activeProductModal,
        setActiveProductModal,
        activePolicyModal,
        setActivePolicyModal,
        isWhatsAppModalOpen,
        setIsWhatsAppModalOpen,
        whatsAppInquiryDetails,
        openWhatsAppModal,
        isSearchOpen,
        setIsSearchOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        isGiftCardModalOpen,
        setIsGiftCardModalOpen,
        resetAllDemonstrationData,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AarhaJewelsContext.Provider>
  );
};

export const useAarhaJewels = () => {
  const context = useContext(AarhaJewelsContext);
  if (!context) {
    throw new Error('useAarhaJewels must be used within an AarhaJewelsProvider');
  }
  return context;
};
