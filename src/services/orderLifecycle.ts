import {
  DemoOrder,
  DemoOrderStatus,
  DemoOrderStatusHistoryItem,
  PaymentVerificationStatus,
} from '../types/jewellery';

/**
 * Confirmed Phase 1 Order Statuses
 */
export const ALL_ORDER_STATUSES: DemoOrderStatus[] = [
  'Pending Payment',
  'Payment Failed',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Refunded',
];

/**
 * Valid Order Fulfillment Transitions (Admin Status Management).
 * Note: 'Pending Payment' -> 'Confirmed' or 'Payment Failed' is restricted exclusively
 * to the separate Admin Payment Verification operation, never ordinary status editing.
 */
export const ALLOWED_ADMIN_STATUS_TRANSITIONS: Record<DemoOrderStatus, DemoOrderStatus[]> = {
  'Pending Payment': ['Cancelled'],
  'Payment Failed': ['Cancelled'],
  Confirmed: ['Processing', 'Cancelled', 'Refunded'],
  Processing: ['Shipped', 'Cancelled', 'Refunded'],
  Shipped: ['Delivered', 'Refunded'],
  Delivered: ['Refunded'],
  Cancelled: ['Refunded'],
  Refunded: [],
};

export function getAllowedNextStatuses(current: DemoOrderStatus): DemoOrderStatus[] {
  return ALLOWED_ADMIN_STATUS_TRANSITIONS[current] || [];
}

export function canTransitionOrderStatus(
  from: DemoOrderStatus,
  to: DemoOrderStatus
): { allowed: boolean; reason?: string } {
  if (from === to) {
    return { allowed: false, reason: 'Order is already in this status.' };
  }
  if (
    from === 'Pending Payment' &&
    (to === 'Confirmed' || to === 'Payment Failed')
  ) {
    return {
      allowed: false,
      reason: 'Use the separate Payment Verification workflow to confirm or fail a pending payment.',
    };
  }
  const allowedTargets = ALLOWED_ADMIN_STATUS_TRANSITIONS[from] || [];
  if (!allowedTargets.includes(to)) {
    return {
      allowed: false,
      reason: `Cannot transition order directly from "${from}" to "${to}".`,
    };
  }
  return { allowed: true };
}

export interface AdminActor {
  id: string;
  name: string;
}

export function applyOrderStatusTransition(
  order: DemoOrder,
  newStatus: DemoOrderStatus,
  actor: AdminActor,
  reason?: string
): { order?: DemoOrder; error?: string } {
  const check = canTransitionOrderStatus(order.status, newStatus);
  if (!check.allowed) {
    return { error: check.reason };
  }

  const timestamp = new Date().toISOString();
  const historyEntry: DemoOrderStatusHistoryItem = {
    previousStatus: order.status,
    status: newStatus,
    timestamp,
    adminId: actor.id,
    adminName: actor.name,
    reason: reason?.trim() || undefined,
    note: reason?.trim()
      ? `${order.status} → ${newStatus} (${reason.trim()})`
      : `Status updated from ${order.status} to ${newStatus} by ${actor.name}.`,
  };

  return {
    order: {
      ...order,
      status: newStatus,
      statusHistory: [...order.statusHistory, historyEntry],
    },
  };
}

/**
 * Separate Payment Verification Operation (Admin Only)
 */
export function applyPaymentVerificationDecision(
  order: DemoOrder,
  decision: 'verify' | 'fail',
  actor: AdminActor,
  reason?: string
): { order?: DemoOrder; error?: string } {
  if (order.status !== 'Pending Payment' && order.status !== 'Payment Failed') {
    return {
      error: `Payment verification only applies to orders in Pending Payment or Payment Failed status (currently "${order.status}").`,
    };
  }

  if (decision === 'fail' && (!reason || !reason.trim())) {
    return {
      error: 'Please provide a clear reason when marking a payment as failed.',
    };
  }

  const timestamp = new Date().toISOString();
  const prevPaymentStatus: PaymentVerificationStatus = order.paymentStatus || 'Awaiting Payment';
  const nextPaymentStatus: PaymentVerificationStatus = decision === 'verify' ? 'Verified' : 'Failed';
  const nextOrderStatus: DemoOrderStatus = decision === 'verify' ? 'Confirmed' : 'Payment Failed';

  const existingHistory = order.paymentVerification?.history || [];
  const paymentHistoryEntry = {
    previousStatus: prevPaymentStatus,
    newStatus: nextPaymentStatus,
    adminName: actor.name,
    adminId: actor.id,
    timestamp,
    reason: reason?.trim() || undefined,
  };

  const orderHistoryEntry: DemoOrderStatusHistoryItem = {
    previousStatus: order.status,
    status: nextOrderStatus,
    timestamp,
    adminId: actor.id,
    adminName: actor.name,
    reason: reason?.trim() || undefined,
    note:
      decision === 'verify'
        ? `Manual payment verified by ${actor.name}${order.paymentSubmission?.referenceId ? ` (Ref: ${order.paymentSubmission.referenceId})` : ''}. Order confirmed.`
        : `Payment marked as failed by ${actor.name}: ${reason?.trim()}.`,
  };

  return {
    order: {
      ...order,
      status: nextOrderStatus,
      paymentStatus: nextPaymentStatus,
      paymentVerification: {
        status: nextPaymentStatus,
        verifiedBy: actor.name,
        verifiedById: actor.id,
        verifiedAt: timestamp,
        reason: reason?.trim() || undefined,
        history: [...existingHistory, paymentHistoryEntry],
      },
      statusHistory: [...order.statusHistory, orderHistoryEntry],
    },
  };
}

/**
 * Cart Item Identity Helper (Product ID + Selected Option/Size)
 */
export function getCartItemKey(productId: string, selectedSize?: string): string {
  return `${productId}::${(selectedSize || 'Standard').trim()}`;
}
