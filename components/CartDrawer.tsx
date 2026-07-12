"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_THRESHOLD = 200;

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQty,
    subtotal,
    shipping,
    total,
    clearCart,
  } = useCart();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-gray-950 shadow-2xl shadow-black/50"
            role="dialog"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <h2 className="text-base font-semibold tracking-widest text-white uppercase">
                  Your Cart
                </h2>
                <p className="mt-0.5 text-xs text-white/40">
                  {items.length === 0
                    ? "Empty"
                    : `${items.reduce((s, i) => s + i.qty, 0)} item${items.reduce((s, i) => s + i.qty, 0) !== 1 ? "s" : ""}`}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-white/40 hover:text-white"
                id="cart-close-btn"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {/* Free shipping progress */}
            {subtotal > 0 && (
              <div className="border-b border-white/5 px-6 py-3">
                <div className="mb-1.5 flex justify-between text-[11px] text-white/50">
                  <span>
                    {remaining > 0
                      ? `Add $${remaining} more for free shipping`
                      : "🎉 You have free shipping!"}
                  </span>
                  <span className="text-white/30">${FREE_SHIPPING_THRESHOLD}</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-amber-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="text-5xl opacity-20">🛒</div>
                  <p className="text-sm text-white/40">
                    Your cart is empty.
                    <br />
                    Explore our collection.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        {/* Colour swatch */}
                        <div
                          className="h-14 w-14 flex-shrink-0 rounded-xl overflow-hidden relative"
                          style={{ background: item.product.gradient }}
                        >
                          {item.product.productShotUrl ? (
                            <img
                              src={item.product.productShotUrl}
                              alt={item.product.name}
                              className="h-full w-full object-contain p-1.5"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-lg font-black text-white/80">
                              {item.product.name[0]}
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {item.product.name}
                              </p>
                              <p className="text-xs text-white/40">
                                {item.product.subName}
                              </p>
                            </div>
                            <p className="text-sm font-bold text-white flex-shrink-0">
                              ${(item.product.priceNum * item.qty).toLocaleString()}
                            </p>
                          </div>

                          {/* Qty controls */}
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center overflow-hidden rounded-full border border-white/15">
                              <button
                                onClick={() =>
                                  updateQty(item.product.id, item.qty - 1)
                                }
                                className="flex h-7 w-7 items-center justify-center text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>
                              <span className="w-8 text-center text-xs font-semibold text-white">
                                {item.qty}
                              </span>
                              <button
                                onClick={() =>
                                  updateQty(item.product.id, item.qty + 1)
                                }
                                className="flex h-7 w-7 items-center justify-center text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="text-xs text-white/30 transition-colors hover:text-red-400"
                              aria-label={`Remove ${item.product.name}`}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Clear cart */}
                  {items.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="mt-2 w-full text-center text-xs text-white/20 transition-colors hover:text-white/50"
                    >
                      Clear all items
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Footer — Totals */}
            {items.length > 0 && (
              <div className="border-t border-white/10 px-6 py-6">
                {/* Line items */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-emerald-400" : ""}>
                      {shipping === 0 ? "Free" : `$${shipping}`}
                    </span>
                  </div>
                  <div className="my-3 border-t border-white/10" />
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-semibold text-white">Total</span>
                    <span className="text-2xl font-black text-white">
                      ${total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* CTA buttons */}
                <button
                  className="mt-5 w-full rounded-full bg-white py-4 text-sm font-bold tracking-widest text-black uppercase transition-all hover:bg-white/90 active:scale-[0.98]"
                  id="checkout-btn"
                >
                  Checkout — ${total.toLocaleString()}
                </button>
                <button
                  onClick={closeCart}
                  className="mt-3 w-full rounded-full border border-white/20 py-3 text-sm font-medium tracking-wider text-white/70 transition-all hover:border-white/50 hover:text-white"
                  id="continue-shopping-btn"
                >
                  Continue Shopping
                </button>

                <p className="mt-4 text-center text-[10px] text-white/25">
                  Taxes calculated at checkout · SSL encrypted
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
