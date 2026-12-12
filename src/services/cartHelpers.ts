import { CartItem, JewelleryProduct } from '../types/jewellery';
import { getCartItemKey } from './orderLifecycle';

export interface RevalidationResult {
  items: CartItem[];
  removedNames: string[];
  adjustedNames: string[];
  priceChangedNames: string[];
  hasIssues: boolean;
}

/**
 * Revalidates cart items against the live product catalogue:
 * - Removes archived (isActive === false) or out-of-stock (quantity <= 0) products.
 * - Caps quantity to available live stock.
 * - Refreshes price & product snapshot so checkout always reflects live catalogue values.
 */
export function revalidateCartItems(
  cartItems: CartItem[],
  liveProducts: JewelleryProduct[]
): RevalidationResult {
  const validItems: CartItem[] = [];
  const removedNames: string[] = [];
  const adjustedNames: string[] = [];
  const priceChangedNames: string[] = [];

  for (const item of cartItems) {
    const live = liveProducts.find((p) => p.id === item.product.id);
    if (!live || live.isActive === false || live.quantity <= 0) {
      removedNames.push(item.product.name);
      continue;
    }

    if (live.price !== item.product.price) {
      priceChangedNames.push(live.name);
    }

    const clampedQty = Math.min(Math.max(1, item.quantity), live.quantity);
    if (clampedQty !== item.quantity) {
      adjustedNames.push(live.name);
    }

    validItems.push({
      product: live,
      quantity: clampedQty,
      selectedSize: item.selectedSize || live.size,
    });
  }

  return {
    items: validItems,
    removedNames,
    adjustedNames,
    priceChangedNames,
    hasIssues: removedNames.length > 0 || adjustedNames.length > 0 || priceChangedNames.length > 0,
  };
}

/**
 * Safely merges a guest cart into an authenticated customer's saved cart,
 * matching items by productId + selectedSize, then revalidates against live inventory.
 */
export function mergeGuestAndAccountCarts(
  accountCart: CartItem[],
  guestCart: CartItem[],
  liveProducts: JewelleryProduct[]
): RevalidationResult {
  const mergedMap = new Map<string, CartItem>();

  for (const item of accountCart) {
    const key = getCartItemKey(item.product.id, item.selectedSize || item.product.size);
    mergedMap.set(key, { ...item });
  }

  for (const guestItem of guestCart) {
    const key = getCartItemKey(guestItem.product.id, guestItem.selectedSize || guestItem.product.size);
    const existing = mergedMap.get(key);
    if (existing) {
      mergedMap.set(key, {
        ...existing,
        quantity: existing.quantity + guestItem.quantity,
      });
    } else {
      mergedMap.set(key, { ...guestItem });
    }
  }

  return revalidateCartItems(Array.from(mergedMap.values()), liveProducts);
}
