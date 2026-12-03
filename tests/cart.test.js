import test from "node:test";
import assert from "node:assert/strict";
import { calculateCartTotals, getAvailableStock, normaliseCart } from "../src/utils/cart.js";
import { validateDeliveryInfo } from "../src/utils/checkout.js";
import { isValidDemoPassword, normaliseEmail } from "../src/utils/account.js";

test("cart restores valid lines, clamps quantity to stock, and drops invalid or sold-out lines", () => {
  const cart = normaliseCart([
    { id: 1, price: 10, stock: 2, quantity: 8 },
    { id: 2, price: 25, stock: 0, quantity: 1 },
    { id: 3, price: "invalid", stock: 5, quantity: 1 },
  ]);
  assert.deepEqual(cart.map(({ id, quantity }) => ({ id, quantity })), [{ id: 1, quantity: 2 }]);
});

test("unknown stock uses a safe demo limit while zero stock stays unavailable", () => {
  assert.equal(getAvailableStock({}), 99);
  assert.equal(getAvailableStock({ stock: 0 }), 0);
  assert.equal(getAvailableStock({ stock: 3.9 }), 3);
});

test("shipping is free for an empty cart and at the free-shipping threshold", () => {
  assert.deepEqual(calculateCartTotals([]), { subtotal: 0, shipping: 0, total: 0 });
  assert.deepEqual(calculateCartTotals([{ price: 900, quantity: 1 }]), { subtotal: 900, shipping: 99, total: 999 });
  assert.deepEqual(calculateCartTotals([{ price: 999, quantity: 1 }]), { subtotal: 999, shipping: 0, total: 999 });
});

test("checkout requires complete delivery details and valid phone and PIN formats", () => {
  const details = { fullName: "Sam Customer", email: "sam@example.com", phone: "9876543210", address: "1 Main Road", city: "Kolkata", state: "West Bengal", pincode: "700001" };
  assert.equal(validateDeliveryInfo(details), null);
  assert.equal(validateDeliveryInfo({ ...details, address: "  " }), "incomplete");
  assert.equal(validateDeliveryInfo({ ...details, phone: "98765" }), "phone");
  assert.equal(validateDeliveryInfo({ ...details, pincode: "70000" }), "pincode");
});

test("demo account inputs normalize email and require an eight-character password", () => {
  assert.equal(normaliseEmail("  Sam@Example.com "), "sam@example.com");
  assert.equal(isValidDemoPassword("password1"), true);
  assert.equal(isValidDemoPassword("short"), false);
});
