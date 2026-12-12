import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();

function loadTsModule(relativePath, mocks = {}) {
  const fullPath = path.resolve(ROOT, relativePath);
  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: fullPath,
  });

  const mod = { exports: {} };
  const localRequire = (specifier) => {
    if (mocks[specifier]) return mocks[specifier];
    if (specifier.startsWith('.')) {
      const resolved = path.resolve(path.dirname(fullPath), specifier) + '.ts';
      if (fs.existsSync(resolved)) {
        return loadTsModule(path.relative(ROOT, resolved), mocks);
      }
    }
    return require(specifier);
  };

  const fn = new vm.Script(`(function(exports, require, module, __filename, __dirname) {\n${transpiled.outputText}\n})`);
  fn.runInThisContext()(mod.exports, localRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const orderLifecycle = loadTsModule('src/services/orderLifecycle.ts');
const cartHelpers = loadTsModule('src/services/cartHelpers.ts');

function makeProduct(overrides = {}) {
  return {
    id: 'prod-1',
    name: 'River Stone Bead Necklace',
    primaryImage: '/images/craft/necklace.jpg',
    description: 'Hand-threaded stone bead necklace.',
    category: 'necklaces',
    subcategory: 'Stone Strand',
    quantity: 5,
    price: 1200,
    size: '18 in',
    isActive: true,
    isDemonstration: true,
    ...overrides,
  };
}

function makeOrder(overrides = {}) {
  return {
    id: 'ord-1',
    orderNumber: 'AJ-2026-0001',
    createdAt: '2026-12-12T10:00:00.000Z',
    customerId: 'cust-1',
    customerEmail: 'customer@example.com',
    shippingAddress: {
      fullName: 'Asha Menon',
      email: 'customer@example.com',
      phone: '9876543210',
      addressLine1: '12 Craft Lane',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
    },
    items: [
      {
        productId: 'prod-1',
        productName: 'River Stone Bead Necklace',
        productImage: '/images/craft/necklace.jpg',
        price: 1200,
        quantity: 1,
      },
    ],
    subtotal: 1200,
    deliveryCharge: 200,
    grandTotal: 1400,
    policyAcknowledged: true,
    status: 'Pending Payment',
    statusHistory: [
      {
        status: 'Pending Payment',
        timestamp: '2026-12-12T10:00:00.000Z',
      },
    ],
    paymentStatus: 'Awaiting Payment',
    isDemonstration: true,
    ...overrides,
  };
}

test('Cart item key differentiates product variants safely', () => {
  const k1 = orderLifecycle.getCartItemKey('prod-1', '16 in');
  const k2 = orderLifecycle.getCartItemKey('prod-1', '18 in');
  const kDefault = orderLifecycle.getCartItemKey('prod-1');
  assert.notEqual(k1, k2);
  assert.equal(kDefault, 'prod-1::Standard');
});

test('Cart revalidation drops archived/out-of-stock items, caps qty, and syncs live prices', () => {
  const live = [
    makeProduct({ id: 'p-active', name: 'Bead Bracelet', price: 950, quantity: 2, isActive: true }),
    makeProduct({ id: 'p-archived', name: 'Archived Piece', price: 800, quantity: 4, isActive: false }),
    makeProduct({ id: 'p-oos', name: 'Sold Out Piece', price: 600, quantity: 0, isActive: true }),
  ];

  const staleCart = [
    { product: makeProduct({ id: 'p-active', name: 'Bead Bracelet', price: 850, quantity: 5 }), quantity: 4, selectedSize: '7 in' },
    { product: makeProduct({ id: 'p-archived', name: 'Archived Piece' }), quantity: 1 },
    { product: makeProduct({ id: 'p-oos', name: 'Sold Out Piece' }), quantity: 1 },
  ];

  const res = cartHelpers.revalidateCartItems(staleCart, live);
  assert.equal(res.hasIssues, true);
  assert.equal(res.items.length, 1);
  assert.equal(res.items[0].quantity, 2); // Capped to live stock
  assert.equal(res.items[0].product.price, 950); // Updated to live price
  assert.deepEqual(res.removedNames, ['Archived Piece', 'Sold Out Piece']);
  assert.deepEqual(res.adjustedNames, ['Bead Bracelet']);
  assert.deepEqual(res.priceChangedNames, ['Bead Bracelet']);
});

test('Guest cart merges safely into account cart without exceeding stock across variants', () => {
  const p = makeProduct({ id: 'p-1', quantity: 5, availableSizes: ['Small', 'Medium'] });
  const guest = [
    { product: p, quantity: 3, selectedSize: 'Small' },
    { product: p, quantity: 2, selectedSize: 'Medium' },
  ];
  const account = [{ product: p, quantity: 4, selectedSize: 'Small' }];

  const merged = cartHelpers.mergeGuestAndAccountCarts(guest, account, [p]);
  const small = merged.items.find((i) => i.selectedSize === 'Small');
  const medium = merged.items.find((i) => i.selectedSize === 'Medium');

  assert.equal(small?.quantity, 5); // 4 + 3 clamped to stock 5
  assert.equal(medium?.quantity, 2);
});

test('Order lifecycle blocks direct transition from Pending Payment to Confirmed via status editor', () => {
  const pendingOrder = makeOrder();
  const attempt = orderLifecycle.applyOrderStatusTransition(
    pendingOrder,
    'Confirmed',
    { id: 'adm-1', name: 'Coordinator' },
    'Trying to skip payment verification'
  );
  assert.ok(attempt.error);
  assert.equal(attempt.order, undefined);
  assert.ok(
    attempt.error.includes('Payment Verification'),
    'Expected error directing admin to Payment Verification workflow'
  );
  assert.deepEqual(orderLifecycle.getAllowedNextStatuses('Pending Payment'), ['Cancelled']);
});

test('Payment failure verification requires a clear reason; verification confirms order and records audit logs', () => {
  const pendingOrder = makeOrder({
    paymentStatus: 'Verification Pending',
    paymentSubmission: {
      referenceId: 'UTR123456789',
      submittedAt: '2026-12-12T10:05:00.000Z',
    },
  });

  const missingReasonFail = orderLifecycle.applyPaymentVerificationDecision(
    pendingOrder,
    'fail',
    { id: 'adm-1', name: 'Coordinator' },
    '   '
  );
  assert.ok(missingReasonFail.error);

  const verifiedRes = orderLifecycle.applyPaymentVerificationDecision(
    pendingOrder,
    'verify',
    { id: 'adm-1', name: 'Coordinator' },
    'Matched bank statement'
  );
  assert.equal(verifiedRes.error, undefined);
  assert.equal(verifiedRes.order?.status, 'Confirmed');
  assert.equal(verifiedRes.order?.paymentStatus, 'Verified');
  assert.equal(verifiedRes.order?.paymentVerification?.history.length, 1);
  assert.equal(verifiedRes.order?.statusHistory.length, 2);

  // Subsequent fulfillment transition works cleanly once Confirmed
  const procRes = orderLifecycle.applyOrderStatusTransition(
    verifiedRes.order,
    'Processing',
    { id: 'adm-1', name: 'Coordinator' },
    'Packed for dispatch'
  );
  assert.equal(procRes.order?.status, 'Processing');
  assert.equal(procRes.order?.statusHistory.at(-1)?.previousStatus, 'Confirmed');
  assert.equal(procRes.order?.statusHistory.at(-1)?.adminName, 'Coordinator');
});
