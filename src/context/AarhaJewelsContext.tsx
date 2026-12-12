import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from 'react';
import {
  JewelleryProduct,
  CartItem,
  DemoOrder,
  DemoOrderStatus,
  DemoOrderShippingAddress,
  CustomerAccount,
  CustomerAddress,
  PaymentSubmission,
  CustomerEnquiry,
  EnquiryStatus,
  PolicyKey,
  PolicyContent,
  SiteRuntimeConfig,
} from '../types/jewellery';
import {
  localProductStore,
  localOrderStore,
  localCartStore,
  localAccountStore,
  localEnquiryStore,
  localSiteConfigStore,
  resetDemonstrationState,
} from '../services/localStore';
import {
  mergeGuestAndAccountCarts,
  revalidateCartItems,
} from '../services/cartHelpers';
import { getCartItemKey } from '../services/orderLifecycle';

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'error' | 'warning';
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'shop' }
  | { view: 'product'; productId: string }
  | { view: 'account' }
  | { view: 'admin' }
  | { view: 'policy'; policyKey: PolicyKey };

function parseLocationToRoute(): AppRoute {
  if (typeof window === 'undefined') return { view: 'home' };
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/shop') return { view: 'shop' };
  if (path === '/account') return { view: 'account' };
  if (path === '/admin') return { view: 'admin' };
  if (path.startsWith('/product/')) {
    const id = decodeURIComponent(path.slice('/product/'.length));
    if (id) return { view: 'product', productId: id };
  }
  if (path.startsWith('/policies/')) {
    const key = decodeURIComponent(path.slice('/policies/'.length)) as PolicyKey;
    const valid: PolicyKey[] = ['shipping', 'cancellation', 'returns', 'privacy', 'terms', 'grievance'];
    if (valid.includes(key)) return { view: 'policy', policyKey: key };
  }
  return { view: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.view) {
    case 'shop':
      return '/shop';
    case 'account':
      return '/account';
    case 'admin':
      return '/admin';
    case 'product':
      return `/product/${encodeURIComponent(route.productId)}`;
    case 'policy':
      return `/policies/${encodeURIComponent(route.policyKey)}`;
    case 'home':
    default:
      return '/';
  }
}

interface AarhaJewelsContextType {
  // Routing & Navigation
  route: AppRoute;
  currentView: AppRoute['view'];
  navigateTo: (route: AppRoute, anchorId?: string) => void;
  setCurrentView: (view: 'home' | 'shop' | 'admin' | 'account') => void;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (cat: string) => void;

  // Products & Inventory
  products: JewelleryProduct[];
  activeProducts: JewelleryProduct[];
  refreshProducts: () => void;
  addProduct: (product: Omit<JewelleryProduct, 'id'>) => JewelleryProduct;
  updateProduct: (id: string, updates: Partial<JewelleryProduct>) => JewelleryProduct | null;
  archiveProduct: (id: string) => JewelleryProduct | null;
  restoreProduct: (id: string) => JewelleryProduct | null;
  deleteProductIfUnordered: (id: string) => { deleted: boolean; archivedInstead?: boolean; reason?: string };
  adjustProductStock: (id: string, delta: number) => JewelleryProduct | null;
  bulkImportCatalogue: (params: {
    creates: Omit<JewelleryProduct, 'id'>[];
    updates: { id: string; changes: Partial<JewelleryProduct> }[];
  }) => { createdCount: number; updatedCount: number };

  // Cart (Variant-Safe & Revalidated)
  cartItems: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: JewelleryProduct, quantity?: number, selectedSize?: string) => boolean;
  removeFromCart: (productId: string, selectedSize?: string) => void;
  updateCartQty: (productId: string, quantity: number, selectedSize?: string) => boolean;
  revalidateCart: () => boolean;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  proceedToCheckout: () => void;

  // Checkout & Orders
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  activeConfirmedOrder: DemoOrder | null;
  setActiveConfirmedOrder: (order: DemoOrder | null) => void;
  isOrderHistoryOpen: boolean;
  setIsOrderHistoryOpen: (open: boolean) => void;
  customerOrders: DemoOrder[];
  allOrders: DemoOrder[];
  placeDemoOrder: (params: {
    shippingAddress: DemoOrderShippingAddress;
    policyAcknowledged: boolean;
    deliveryCharge?: number;
  }) => DemoOrder | null;
  submitPaymentProof: (orderId: string, submission: PaymentSubmission) => { success: boolean; error?: string };
  verifyPaymentAsAdmin: (orderId: string, decision: 'verify' | 'fail', reason?: string) => { success: boolean; error?: string };
  updateOrderStatusAsAdmin: (orderId: string, status: DemoOrderStatus, reason?: string) => { success: boolean; error?: string };

  // Accounts & Auth
  currentCustomer: CustomerAccount | null;
  allAccounts: CustomerAccount[];
  hasAdminAccount: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'signin' | 'register' | 'recover';
  setAuthModalMode: (mode: 'signin' | 'register' | 'recover') => void;
  pendingCheckoutAuth: boolean;
  openAuthModal: (mode?: 'signin' | 'register' | 'recover') => void;
  login: (email: string, password: string, requiredRole?: 'customer' | 'admin') => Promise<{ success: boolean; error?: string }>;
  register: (data: { fullName: string; email: string; password: string; phone?: string }) => Promise<{ success: boolean; error?: string }>;
  setupInitialAdmin: (data: { fullName: string; email: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  requestPasswordReset: (email: string) => { success: boolean; demoCode?: string; error?: string };
  resetPasswordWithCode: (email: string, code: string, newPassword: string) => Promise<{ success: boolean; error?: string }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updates: { fullName: string; phone?: string }) => void;
  saveAddresses: (addresses: CustomerAddress[]) => void;
  logout: () => void;

  // Enquiries & Site Config / Policies
  enquiries: CustomerEnquiry[];
  submitEnquiry: (data: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>) => CustomerEnquiry;
  updateEnquiryStatus: (id: string, status: EnquiryStatus, adminNote?: string) => void;
  siteConfig: SiteRuntimeConfig;
  updateSiteConfig: (config: SiteRuntimeConfig) => void;
  policies: Record<PolicyKey, PolicyContent>;
  updatePolicy: (key: PolicyKey, content: PolicyContent) => void;

  // Modals & Drawers
  activeProductModal: JewelleryProduct | null;
  setActiveProductModal: (product: JewelleryProduct | null) => void;
  activePolicyModal: PolicyKey | null;
  setActivePolicyModal: (policy: PolicyKey | null) => void;
  isWhatsAppModalOpen: boolean;
  setIsWhatsAppModalOpen: (open: boolean) => void;
  whatsAppInquiryDetails: { type: 'order' | 'craft' | 'sizing' | 'general'; title?: string; ref?: string };
  openWhatsAppModal: (details?: { type: 'order' | 'craft' | 'sizing' | 'general'; title?: string; ref?: string }) => void;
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
  const [route, setRoute] = useState<AppRoute>(() => parseLocationToRoute());
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocationToRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((nextRoute: AppRoute, anchorId?: string) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const setCurrentView = useCallback(
    (view: 'home' | 'shop' | 'admin' | 'account') => {
      navigateTo({ view });
    },
    [navigateTo]
  );

  // Products
  const [products, setProducts] = useState<JewelleryProduct[]>(() => localProductStore.getProducts(true));
  const activeProducts = useMemo(() => products.filter((p) => p.isActive !== false), [products]);

  const refreshProducts = useCallback(() => {
    setProducts(localProductStore.getProducts(true));
  }, []);

  // Accounts & Auth
  const [currentCustomer, setCurrentCustomer] = useState<CustomerAccount | null>(() =>
    localAccountStore.getCurrentAccount()
  );
  const [allAccounts, setAllAccounts] = useState<CustomerAccount[]>(() => localAccountStore.getAccounts());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register' | 'recover'>('signin');
  const [pendingCheckoutAuth, setPendingCheckoutAuth] = useState(false);

  const refreshAccounts = useCallback(() => {
    setAllAccounts(localAccountStore.getAccounts());
    setCurrentCustomer(localAccountStore.getCurrentAccount());
  }, []);

  const hasAdminAccount = useMemo(
    () => allAccounts.some((a) => a.role === 'admin'),
    [allAccounts]
  );

  // Orders
  const [allOrders, setAllOrders] = useState<DemoOrder[]>(() => localOrderStore.getAllOrders());
  const customerOrders = useMemo(
    () => localOrderStore.getOrdersForCustomer(currentCustomer),
    [allOrders, currentCustomer]
  );

  // Enquiries, Site Config & Policies
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => localEnquiryStore.getEnquiries());
  const [siteConfig, setSiteConfig] = useState<SiteRuntimeConfig>(() => localSiteConfigStore.getConfig());
  const [policies, setPolicies] = useState<Record<PolicyKey, PolicyContent>>(() =>
    localSiteConfigStore.getPolicies()
  );

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>(() => localCartStore.getCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeConfirmedOrder, setActiveConfirmedOrder] = useState<DemoOrder | null>(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);

  // Modals
  const [activeProductModal, setActiveProductModal] = useState<JewelleryProduct | null>(null);
  const [activePolicyModal, setActivePolicyModal] = useState<PolicyKey | null>(null);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [whatsAppInquiryDetails, setWhatsAppInquiryDetails] = useState<{
    type: 'order' | 'craft' | 'sizing' | 'general';
    title?: string;
    ref?: string;
  }>({ type: 'general' });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGiftCardModalOpen, setIsGiftCardModalOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback(
    (title: string, message: string, type: 'success' | 'info' | 'error' | 'warning' = 'success') => {
      const id = Date.now().toString() + Math.random().toString().slice(2, 6);
      setToasts((prev) => [...prev, { id, title, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Sync cart storage
  useEffect(() => {
    localCartStore.saveCart(cartItems);
    if (currentCustomer && currentCustomer.role === 'customer') {
      localAccountStore.updateSavedCart(currentCustomer.id, cartItems);
    }
  }, [cartItems, currentCustomer?.id]);

  const revalidateCart = useCallback((): boolean => {
    const liveProducts = localProductStore.getProducts(true);
    const result = revalidateCartItems(cartItems, liveProducts);
    if (result.hasIssues) {
      setCartItems(result.items);
      const msgs: string[] = [];
      if (result.removedNames.length > 0) {
        msgs.push(`Removed unavailable item(s): ${result.removedNames.join(', ')}.`);
      }
      if (result.adjustedNames.length > 0) {
        msgs.push(`Adjusted quantity to available stock for: ${result.adjustedNames.join(', ')}.`);
      }
      if (result.priceChangedNames.length > 0) {
        msgs.push(`Updated current pricing for: ${result.priceChangedNames.join(', ')}.`);
      }
      addToast('Bag Revalidated', msgs.join(' '), 'warning');
      return result.items.length > 0;
    }
    return result.items.length > 0;
  }, [cartItems, addToast]);

  const performCartMerge = useCallback(
    (account: CustomerAccount) => {
      if (account.role === 'admin') return;
      const guestCart = localCartStore.getCart();
      const accountCart = account.savedCart || [];
      const liveProducts = localProductStore.getProducts(true);
      const merged = mergeGuestAndAccountCarts(accountCart, guestCart, liveProducts);
      setCartItems(merged.items);
      localCartStore.saveCart(merged.items);
      localAccountStore.updateSavedCart(account.id, merged.items);
      if (merged.hasIssues) {
        addToast(
          'Bag Merged & Revalidated',
          'Your bag items were updated to match current stock and prices.',
          'info'
        );
      }
    },
    [addToast]
  );

  const openAuthModal = useCallback((mode: 'signin' | 'register' | 'recover' = 'signin') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  const login = useCallback(
    async (
      email: string,
      password: string,
      requiredRole?: 'customer' | 'admin'
    ): Promise<{ success: boolean; error?: string }> => {
      const res = await localAccountStore.login(email, password, requiredRole);
      if (res.success && res.customer) {
        setCurrentCustomer(res.customer);
        refreshAccounts();
        if (res.customer.role === 'customer') {
          performCartMerge(res.customer);
        }
        setIsAuthModalOpen(false);
        addToast('Signed In', `Welcome back, ${res.customer.fullName}.`, 'success');

        if (pendingCheckoutAuth && res.customer.role === 'customer') {
          setPendingCheckoutAuth(false);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }
        return { success: true };
      }
      return { success: false, error: res.error || 'Authentication failed.' };
    },
    [performCartMerge, refreshAccounts, addToast, pendingCheckoutAuth]
  );

  const register = useCallback(
    async (data: {
      fullName: string;
      email: string;
      password: string;
      phone?: string;
    }): Promise<{ success: boolean; error?: string }> => {
      const res = await localAccountStore.registerCustomer(data);
      if (res.success && res.customer) {
        setCurrentCustomer(res.customer);
        refreshAccounts();
        performCartMerge(res.customer);
        setIsAuthModalOpen(false);
        addToast('Account Created', `Welcome to Aarha Jewels, ${res.customer.fullName}.`, 'success');

        if (pendingCheckoutAuth) {
          setPendingCheckoutAuth(false);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }
        return { success: true };
      }
      return { success: false, error: res.error || 'Could not create account.' };
    },
    [performCartMerge, refreshAccounts, addToast, pendingCheckoutAuth]
  );

  const setupInitialAdmin = useCallback(
    async (data: { fullName: string; email: string; password: string }) => {
      const res = await localAccountStore.setupInitialAdmin(data);
      if (res.success && res.admin) {
        refreshAccounts();
        addToast('Admin Account Ready', `Signed in as ${res.admin.fullName}.`, 'success');
        return { success: true };
      }
      return { success: false, error: res.error || 'Setup failed.' };
    },
    [refreshAccounts, addToast]
  );

  const requestPasswordReset = useCallback((email: string) => {
    return localAccountStore.requestPasswordReset(email);
  }, []);

  const resetPasswordWithCode = useCallback(
    async (email: string, code: string, newPassword: string) => {
      const res = await localAccountStore.resetPasswordWithCode(email, code, newPassword);
      if (res.success) {
        addToast('Password Reset', 'Your password has been updated. Please sign in.', 'success');
      }
      return res;
    },
    [addToast]
  );

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      if (!currentCustomer) return { success: false, error: 'Not signed in.' };
      const res = await localAccountStore.changePassword(currentCustomer.id, currentPassword, newPassword);
      if (res.success) {
        refreshAccounts();
        addToast('Password Updated', 'Your account password has been changed.', 'success');
      }
      return res;
    },
    [currentCustomer, refreshAccounts, addToast]
  );

  const updateProfile = useCallback(
    (updates: { fullName: string; phone?: string }) => {
      if (!currentCustomer) return;
      const updated = localAccountStore.updateProfile(currentCustomer.id, updates);
      if (updated) {
        refreshAccounts();
        addToast('Profile Saved', 'Your personal details have been updated.', 'success');
      }
    },
    [currentCustomer, refreshAccounts, addToast]
  );

  const saveAddresses = useCallback(
    (addresses: CustomerAddress[]) => {
      if (!currentCustomer) return;
      const updated = localAccountStore.saveAddresses(currentCustomer.id, addresses);
      if (updated) {
        refreshAccounts();
        addToast('Addresses Updated', 'Your delivery address book has been saved.', 'success');
      }
    },
    [currentCustomer, refreshAccounts, addToast]
  );

  const logout = useCallback(() => {
    localAccountStore.logout();
    setCurrentCustomer(null);
    setPendingCheckoutAuth(false);
    setIsCheckoutOpen(false);
    setIsOrderHistoryOpen(false);
    if (route.view === 'account' || route.view === 'admin') {
      navigateTo({ view: 'home' });
    }
    addToast('Signed Out', 'You have been signed out safely.', 'info');
  }, [route.view, navigateTo, addToast]);

  // Cart Actions (Variant-Safe)
  const addToCart = useCallback(
    (product: JewelleryProduct, quantity = 1, selectedSize?: string): boolean => {
      const currentProducts = localProductStore.getProducts(true);
      const latestProd = currentProducts.find((p) => p.id === product.id);
      if (!latestProd || latestProd.isActive === false) {
        addToast('Unavailable', 'This creation is currently archived or unavailable.', 'warning');
        return false;
      }
      if (latestProd.quantity <= 0) {
        addToast('Out of Stock', `${latestProd.name} is currently out of stock.`, 'warning');
        return false;
      }

      const option = selectedSize || latestProd.size;
      const targetKey = getCartItemKey(latestProd.id, option);

      setCartItems((prev) => {
        const existing = prev.find(
          (item) => getCartItemKey(item.product.id, item.selectedSize || item.product.size) === targetKey
        );
        const currentQty = existing ? existing.quantity : 0;
        const totalQtyForProduct = prev
          .filter((item) => item.product.id === latestProd.id)
          .reduce((sum, item) => sum + item.quantity, 0);

        const remainingAllowed = Math.max(0, latestProd.quantity - (totalQtyForProduct - currentQty));
        const requested = currentQty + quantity;

        if (requested > remainingAllowed) {
          addToast(
            'Stock Limit Reached',
            `Only ${latestProd.quantity} unit(s) available in total. Bag adjusted to available stock.`,
            'warning'
          );
          if (remainingAllowed <= 0) return prev;
          if (existing) {
            return prev.map((item) =>
              getCartItemKey(item.product.id, item.selectedSize || item.product.size) === targetKey
                ? { ...item, product: latestProd, quantity: remainingAllowed }
                : item
            );
          }
          return [...prev, { product: latestProd, quantity: remainingAllowed, selectedSize: option }];
        }

        if (existing) {
          return prev.map((item) =>
            getCartItemKey(item.product.id, item.selectedSize || item.product.size) === targetKey
              ? { ...item, product: latestProd, quantity: requested }
              : item
          );
        }
        return [...prev, { product: latestProd, quantity, selectedSize: option }];
      });

      addToast('Added to Bag', `${latestProd.name} added to your shopping bag.`, 'success');
      setIsCartOpen(true);
      return true;
    },
    [addToast]
  );

  const removeFromCart = useCallback(
    (productId: string, selectedSize?: string) => {
      const targetKey = getCartItemKey(productId, selectedSize);
      setCartItems((prev) =>
        prev.filter((item) => {
          const itemKey = getCartItemKey(item.product.id, item.selectedSize || item.product.size);
          return selectedSize !== undefined ? itemKey !== targetKey : item.product.id !== productId;
        })
      );
      addToast('Item Removed', 'Item removed from your shopping bag.', 'info');
    },
    [addToast]
  );

  const updateCartQty = useCallback(
    (productId: string, quantity: number, selectedSize?: string): boolean => {
      if (quantity <= 0) {
        removeFromCart(productId, selectedSize);
        return true;
      }

      const currentProducts = localProductStore.getProducts(true);
      const targetProd = currentProducts.find((p) => p.id === productId);
      if (!targetProd || targetProd.isActive === false) {
        removeFromCart(productId, selectedSize);
        return false;
      }

      const targetKey = getCartItemKey(productId, selectedSize || targetProd.size);
      const otherVariantsQty = cartItems
        .filter(
          (item) =>
            item.product.id === productId &&
            getCartItemKey(item.product.id, item.selectedSize || item.product.size) !== targetKey
        )
        .reduce((sum, item) => sum + item.quantity, 0);

      if (quantity + otherVariantsQty > targetProd.quantity) {
        addToast(
          'Stock Limit Reached',
          `Cannot exceed ${targetProd.quantity} available unit(s).`,
          'warning'
        );
        return false;
      }

      setCartItems((prev) =>
        prev.map((item) => {
          const itemKey = getCartItemKey(item.product.id, item.selectedSize || item.product.size);
          if (selectedSize !== undefined ? itemKey === targetKey : item.product.id === productId) {
            return { ...item, product: targetProd, quantity };
          }
          return item;
        })
      );
      return true;
    },
    [cartItems, removeFromCart, addToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
    localCartStore.clearCart();
  }, []);

  const cartCount = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cartItems]
  );

  // Mandatory Authentication Gate Before Checkout
  const proceedToCheckout = useCallback(() => {
    const stillHasItems = revalidateCart();
    if (!stillHasItems) {
      addToast('Bag is Empty', 'Add available handmade creations before checking out.', 'warning');
      return;
    }

    if (!currentCustomer) {
      setPendingCheckoutAuth(true);
      setIsCartOpen(false);
      openAuthModal('signin');
      addToast(
        'Account Required',
        'Please sign in or create an account to continue to checkout.',
        'info'
      );
      return;
    }

    if (currentCustomer.role === 'admin') {
      addToast(
        'Customer Account Required',
        'Please sign in with a customer account to place orders.',
        'warning'
      );
      return;
    }

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, [revalidateCart, currentCustomer, openAuthModal, addToast]);

  // Order Placement (Authenticated Customer Required)
  const placeDemoOrder = useCallback(
    (params: {
      shippingAddress: DemoOrderShippingAddress;
      policyAcknowledged: boolean;
      deliveryCharge?: number;
    }): DemoOrder | null => {
      if (!currentCustomer) {
        addToast('Sign In Required', 'You must be signed in to place an order.', 'error');
        return null;
      }
      if (cartItems.length === 0) {
        addToast('Bag is Empty', 'Please add creations to your bag before checkout.', 'error');
        return null;
      }

      const liveProducts = localProductStore.getProducts(true);
      const revalidated = revalidateCartItems(cartItems, liveProducts);
      if (revalidated.hasIssues) {
        setCartItems(revalidated.items);
        addToast(
          'Catalogue Updated',
          'Prices or stock changed. Please review your updated bag before placing the order.',
          'warning'
        );
        return null;
      }

      const computedSubtotal = revalidated.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      const order = localOrderStore.createOrder({
        shippingAddress: params.shippingAddress,
        cartItems: revalidated.items,
        subtotal: computedSubtotal,
        deliveryCharge: params.deliveryCharge ?? siteConfig.deliveryChargeInr,
        policyAcknowledged: params.policyAcknowledged,
        customer: currentCustomer,
      });

      setAllOrders(localOrderStore.getAllOrders());
      refreshProducts();
      clearCart();
      setIsCheckoutOpen(false);
      setActiveConfirmedOrder(order);
      addToast(
        'Order Recorded',
        `Order ${order.orderNumber} placed in Pending Payment status.`,
        'success'
      );
      return order;
    },
    [currentCustomer, cartItems, siteConfig.deliveryChargeInr, refreshProducts, clearCart, addToast]
  );

  const submitPaymentProof = useCallback(
    (orderId: string, submission: PaymentSubmission) => {
      if (!currentCustomer) return { success: false, error: 'Authentication required.' };
      const res = localOrderStore.submitPaymentProof(orderId, currentCustomer.id, submission);
      if (res.error || !res.order) {
        addToast('Submission Failed', res.error || 'Could not submit payment proof.', 'error');
        return { success: false, error: res.error };
      }
      setAllOrders(localOrderStore.getAllOrders());
      if (activeConfirmedOrder?.id === orderId) {
        setActiveConfirmedOrder(res.order);
      }
      addToast(
        'Payment Reference Submitted',
        `Order ${res.order.orderNumber} is now awaiting admin verification.`,
        'success'
      );
      return { success: true };
    },
    [currentCustomer, activeConfirmedOrder?.id, addToast]
  );

  const verifyPaymentAsAdmin = useCallback(
    (orderId: string, decision: 'verify' | 'fail', reason?: string) => {
      if (!currentCustomer || currentCustomer.role !== 'admin') {
        addToast('Unauthorized', 'Only authorized administrators can verify payments.', 'error');
        return { success: false, error: 'Admin authorization required.' };
      }
      const res = localOrderStore.verifyPaymentAsAdmin(
        orderId,
        decision,
        { id: currentCustomer.id, name: currentCustomer.fullName },
        reason
      );
      if (res.error || !res.order) {
        addToast('Verification Blocked', res.error || 'Could not update payment verification.', 'error');
        return { success: false, error: res.error };
      }
      setAllOrders(localOrderStore.getAllOrders());
      addToast(
        decision === 'verify' ? 'Payment Verified' : 'Payment Marked Failed',
        `Order ${res.order.orderNumber} updated to "${res.order.status}".`,
        decision === 'verify' ? 'success' : 'warning'
      );
      return { success: true };
    },
    [currentCustomer, addToast]
  );

  const updateOrderStatusAsAdmin = useCallback(
    (orderId: string, status: DemoOrderStatus, reason?: string) => {
      if (!currentCustomer || currentCustomer.role !== 'admin') {
        addToast('Unauthorized', 'Only authorized administrators can update order statuses.', 'error');
        return { success: false, error: 'Admin authorization required.' };
      }
      const res = localOrderStore.updateOrderStatusAsAdmin(
        orderId,
        status,
        { id: currentCustomer.id, name: currentCustomer.fullName },
        reason
      );
      if (res.error || !res.order) {
        addToast('Invalid Transition', res.error || 'Transition not permitted.', 'error');
        return { success: false, error: res.error };
      }
      setAllOrders(localOrderStore.getAllOrders());
      refreshProducts();
      addToast('Order Status Updated', `${res.order.orderNumber} → "${status}".`, 'info');
      return { success: true };
    },
    [currentCustomer, refreshProducts, addToast]
  );

  // Admin Product Operations (with role check & archive safety)
  const addProduct = useCallback(
    (productData: Omit<JewelleryProduct, 'id'>): JewelleryProduct => {
      const created = localProductStore.addProduct(productData);
      refreshProducts();
      addToast('Catalogue Updated', `${created.name} added to catalogue.`, 'success');
      return created;
    },
    [refreshProducts, addToast]
  );

  const updateProduct = useCallback(
    (id: string, updates: Partial<JewelleryProduct>): JewelleryProduct | null => {
      const updated = localProductStore.updateProduct(id, updates);
      if (updated) {
        refreshProducts();
        addToast('Product Updated', `${updated.name} saved.`, 'success');
      }
      return updated;
    },
    [refreshProducts, addToast]
  );

  const archiveProduct = useCallback(
    (id: string) => {
      const archived = localProductStore.archiveProduct(id);
      if (archived) {
        refreshProducts();
        addToast('Product Archived', `${archived.name} hidden from storefront while preserving order history.`, 'info');
      }
      return archived;
    },
    [refreshProducts, addToast]
  );

  const restoreProduct = useCallback(
    (id: string) => {
      const restored = localProductStore.restoreProduct(id);
      if (restored) {
        refreshProducts();
        addToast('Product Restored', `${restored.name} is now active on storefront.`, 'success');
      }
      return restored;
    },
    [refreshProducts, addToast]
  );

  const deleteProductIfUnordered = useCallback(
    (id: string) => {
      const res = localProductStore.deleteProductIfUnordered(id);
      refreshProducts();
      if (res.archivedInstead) {
        addToast('Archived Instead of Deleted', res.reason || 'Product archived.', 'info');
      } else if (res.deleted) {
        addToast('Product Deleted', 'Unused draft product removed.', 'info');
      }
      return res;
    },
    [refreshProducts, addToast]
  );

  const adjustProductStock = useCallback(
    (id: string, delta: number) => {
      const updated = localProductStore.adjustStock(id, delta);
      if (updated) refreshProducts();
      return updated;
    },
    [refreshProducts]
  );

  const bulkImportCatalogue = useCallback(
    (params: {
      creates: Omit<JewelleryProduct, 'id'>[];
      updates: { id: string; changes: Partial<JewelleryProduct> }[];
    }) => {
      let createdCount = 0;
      let updatedCount = 0;
      params.creates.forEach((item) => {
        localProductStore.addProduct(item);
        createdCount++;
      });
      params.updates.forEach((u) => {
        if (localProductStore.updateProduct(u.id, u.changes)) {
          updatedCount++;
        }
      });
      refreshProducts();
      addToast(
        'Catalogue Import Applied',
        `${createdCount} added, ${updatedCount} updated.`,
        'success'
      );
      return { createdCount, updatedCount };
    },
    [refreshProducts, addToast]
  );

  // Enquiries & Config
  const submitEnquiry = useCallback(
    (data: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>) => {
      const created = localEnquiryStore.addEnquiry(data);
      setEnquiries(localEnquiryStore.getEnquiries());
      addToast('Enquiry Received', 'Thank you. Your message has been recorded for our team.', 'success');
      return created;
    },
    [addToast]
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: EnquiryStatus, adminNote?: string) => {
      localEnquiryStore.updateEnquiry(id, status, adminNote);
      setEnquiries(localEnquiryStore.getEnquiries());
      addToast('Enquiry Updated', `Status changed to "${status}".`, 'info');
    },
    [addToast]
  );

  const updateSiteConfig = useCallback(
    (config: SiteRuntimeConfig) => {
      const saved = localSiteConfigStore.saveConfig(config);
      setSiteConfig(saved);
      addToast('Configuration Saved', 'Storefront & payment settings updated locally.', 'success');
    },
    [addToast]
  );

  const updatePolicy = useCallback(
    (key: PolicyKey, content: PolicyContent) => {
      const saved = localSiteConfigStore.savePolicy(key, content);
      setPolicies(saved);
      addToast('Policy Saved', `"${content.title}" updated locally.`, 'success');
    },
    [addToast]
  );

  const openWhatsAppModal = useCallback(
    (details?: { type: 'order' | 'craft' | 'sizing' | 'general'; title?: string; ref?: string }) => {
      setWhatsAppInquiryDetails(details || { type: 'general' });
      setIsWhatsAppModalOpen(true);
    },
    []
  );

  const resetAllDemonstrationData = useCallback(() => {
    resetDemonstrationState();
    refreshProducts();
    setAllOrders(localOrderStore.getAllOrders());
    setCartItems(localCartStore.getCart());
    setEnquiries(localEnquiryStore.getEnquiries());
    setSiteConfig(localSiteConfigStore.getConfig());
    setPolicies(localSiteConfigStore.getPolicies());
    addToast('Demo Data Reset', 'Catalogue, orders, and settings returned to initial sample state.', 'info');
  }, [refreshProducts, addToast]);

  // Body Scroll Lock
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

    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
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

  // Escape Key Close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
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
        route,
        currentView: route.view,
        navigateTo,
        setCurrentView,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        products,
        activeProducts,
        refreshProducts,
        addProduct,
        updateProduct,
        archiveProduct,
        restoreProduct,
        deleteProductIfUnordered,
        adjustProductStock,
        bulkImportCatalogue,
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        revalidateCart,
        clearCart,
        cartCount,
        cartTotal,
        proceedToCheckout,
        isCheckoutOpen,
        setIsCheckoutOpen,
        activeConfirmedOrder,
        setActiveConfirmedOrder,
        isOrderHistoryOpen,
        setIsOrderHistoryOpen,
        customerOrders,
        allOrders,
        placeDemoOrder,
        submitPaymentProof,
        verifyPaymentAsAdmin,
        updateOrderStatusAsAdmin,
        currentCustomer,
        allAccounts,
        hasAdminAccount,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        pendingCheckoutAuth,
        openAuthModal,
        login,
        register,
        setupInitialAdmin,
        requestPasswordReset,
        resetPasswordWithCode,
        changePassword,
        updateProfile,
        saveAddresses,
        logout,
        enquiries,
        submitEnquiry,
        updateEnquiryStatus,
        siteConfig,
        updateSiteConfig,
        policies,
        updatePolicy,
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
