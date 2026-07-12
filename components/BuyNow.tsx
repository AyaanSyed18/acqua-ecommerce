"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface BuyNowProps {
  product: Product;
  onNext?: () => void;
  isLast?: boolean;
}

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function BuyNow({ product, onNext, isLast }: BuyNowProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      {/* Background blobs */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{ background: product.themeColor }}
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl"
        style={{ background: product.themeColor }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-start"
        >
          {/* ── Left — Price + purchase ── */}
          <div>
            <motion.p
              variants={fadeUpVariant}
              className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/40"
            >
              Acquire
            </motion.p>
            <motion.div variants={fadeUpVariant} className="flex items-baseline gap-4">
              <span className="text-6xl font-black text-white md:text-7xl">
                {product.buyNowSection.price}
              </span>
              <span className="text-base font-light text-white/50">
                {product.buyNowSection.unit}
              </span>
            </motion.div>

            {/* Additional product meta */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-5 flex flex-wrap gap-2"
            >
              {[product.concentration, product.family].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/50"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Fragrance Pyramid */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                Fragrance Pyramid
              </p>
              <div className="space-y-3">
                {product.buyNowSection.fragranceNotes.map((note) => {
                  const [label, ...rest] = note.split(": ");
                  return (
                    <div key={note} className="flex items-baseline gap-3">
                      <span
                        className="min-w-[48px] text-xs font-bold uppercase tracking-widest"
                        style={{ color: product.themeColor }}
                      >
                        {label}
                      </span>
                      <span className="text-sm text-white/70">{rest.join(": ")}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Season & Occasion tags */}
            <motion.div variants={fadeUpVariant} className="mt-6 space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs text-white/30 uppercase tracking-widest w-16">Season</span>
                <div className="flex flex-wrap gap-2">
                  {product.season.map((s) => (
                    <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs text-white/30 uppercase tracking-widest w-16">Mood</span>
                <div className="flex flex-wrap gap-2">
                  {product.occasion.map((o) => (
                    <span key={o} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">{o}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quantity + Add to Cart */}
            <motion.div variants={fadeUpVariant} className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-0 overflow-hidden rounded-full border border-white/20">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-12 items-center justify-center text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  id="qty-decrease-btn"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 text-center text-base font-semibold text-white">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-12 w-12 items-center justify-center text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  id="qty-increase-btn"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="glow-btn flex-1 rounded-full py-3 text-base font-semibold tracking-widest text-white uppercase transition-all"
                style={{
                  background: product.gradient,
                  boxShadow: added ? `0 0 30px ${product.themeColor}80` : undefined,
                }}
                id={`add-to-cart-${product.id}`}
              >
                {added ? "✓ Added to Cart" : "Add to Cart"}
              </button>
            </motion.div>

            <motion.button
              variants={fadeUpVariant}
              className="mt-4 w-full rounded-full border border-white/20 py-3 text-sm font-medium tracking-wider text-white/70 transition-all hover:border-white/50 hover:text-white"
              id={`wishlist-${product.id}`}
            >
              ♡ Add to Wishlist
            </motion.button>
          </div>

          {/* ── Right — Delivery & Return ── */}
          <div className="space-y-6">
            {/* Performance */}
            <motion.div
              variants={fadeUpVariant}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                Performance
              </p>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Longevity</span>
                  <span className="font-medium text-white">{product.longevity}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Sillage</span>
                  <span className="font-medium text-white">{product.sillage}</span>
                </div>
              </div>
            </motion.div>

            {/* Delivery */}
            <motion.div
              variants={fadeUpVariant}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="mb-3 flex items-center gap-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-sm"
                  style={{ background: product.gradient }}
                >
                  ✦
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  Delivery
                </p>
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {product.buyNowSection.deliveryPromise}
              </p>
            </motion.div>

            {/* Return Policy */}
            <motion.div
              variants={fadeUpVariant}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="mb-3 flex items-center gap-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-sm"
                  style={{ background: product.gradient }}
                >
                  ↩
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  Risk-Free Trial
                </p>
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {product.buyNowSection.returnPolicy}
              </p>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={fadeUpVariant} className="grid grid-cols-3 gap-4">
              {[
                { icon: "🌿", label: "Cruelty Free" },
                { icon: "♻", label: "Eco Packaging" },
                { icon: "🏆", label: "Award Winning" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 py-4 text-center backdrop-blur-sm"
                >
                  <span className="text-xl">{icon}</span>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-white/40">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* ── Next Fragrance CTA ── */}
        {!isLast && onNext && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-32 flex flex-col items-center gap-6 border-t border-white/10 pt-24 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/30">
              Continue the Sensory Journey
            </p>
            <button
              onClick={onNext}
              className="group relative overflow-hidden rounded-full border border-white/20 px-10 py-5 text-lg font-semibold tracking-widest text-white uppercase transition-all hover:border-white/60"
              id="next-fragrance-btn"
            >
              <span className="relative z-10">Explore Next Fragrance →</span>
              <div
                className="absolute inset-0 -translate-x-full transition-transform duration-500 group-hover:translate-x-0"
                style={{ background: product.gradient, opacity: 0.3 }}
              />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
