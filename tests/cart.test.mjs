/** Headless domain test. This does not pretend to test rendering or GSAP. */
import assert from 'node:assert/strict';
const store = new Map();
globalThis.localStorage = {
  getItem: (key) => store.has(key) ? store.get(key) : null,
  setItem: (key, value) => store.set(key, String(value)),
  clear: () => store.clear()
};
globalThis.window = {dispatchEvent:() => {}};
const cart = await import('../js/cart.js');
assert.equal(cart.cartCount(), 0);
cart.addToCart('double-cheese', 2, ['cheese']);
assert.equal(cart.cartCount(), 2);
assert.equal(cart.getCart()[0].extras[0], 'cheese');
assert.equal(cart.itemUnitPrice(cart.getCart()[0]), 13.99);
cart.addToCart('double-cheese', 1, ['cheese']);
assert.equal(cart.getCart()[0].qty, 3);
cart.addToCart('classic-fries', 1);
assert.equal(cart.cartCount(), 4);
const key = cart.itemKey(cart.getCart()[0]);
cart.updateQty(key, -2);
assert.equal(cart.getCart()[0].qty, 1);
const t = cart.totals();
assert.equal(Number(t.total.toFixed(2)),20.97); // 13.99 + 3.99 + demo delivery 2.99
cart.removeItem(key);
assert.equal(cart.cartCount(), 1);
// A new import sees same storage data: persistence is not tied to page lifecycle.
assert.ok(store.get('stack-house-demo-cart-v1').includes('classic-fries'));
cart.addToCart('invalid-product', 1);
assert.equal(cart.cartCount(), 1);
cart.clearCart();
assert.equal(cart.cartCount(), 0);
// Tampered/unreadable cart data must never crash the renderer.
localStorage.setItem('stack-house-demo-cart-v1', '{bad json');
assert.deepEqual(cart.getCart(), []);
console.log('PASS: cart persistent storage, qty/extras/pricing/removal/tamper recovery');
