"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { products as mockProducts, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-white/25 hover:bg-white/10"
    >
      {/* Top gradient panel */}
      <div
        className="relative flex h-72 items-center justify-center overflow-hidden"
        style={{ background: product.gradient }}
      >
        {/* Decorative rings */}
        {[140, 110, 80].map((size, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110"
            style={{ width: size, height: size }}
          />
        ))}

        {/* Name watermark or Product Shot */}
        {product.productShotUrl ? (
          <img
            src={product.productShotUrl}
            alt={product.name}
            className="relative z-10 w-full h-full max-h-48 object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span
            className="relative z-10 select-none text-8xl font-black text-white/20 transition-all duration-500 group-hover:scale-105 group-hover:text-white/30"
            style={{ textShadow: `0 0 60px ${product.themeColor}` }}
          >
            {product.name}
          </span>
        )}

        {/* Feature pills overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <span
              key={f}
              className="rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur-sm"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-black tracking-widest text-white uppercase">
              {product.name}
            </h2>
            <p className="mt-0.5 text-sm text-white/50">{product.subName}</p>
          </div>
          <span className="text-2xl font-black text-white">{product.price}</span>
        </div>

        {/* Family + concentration */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40">
            {product.family}
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40">
            {product.stats.find((s) => s.label === "Longevity")?.val} longevity
          </span>
        </div>

        {/* Description */}
        <p className="mt-4 flex-1 text-sm leading-relaxed text-white/60">
          {product.description}
        </p>

        {/* Stats row */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
          {product.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-sm font-bold text-white">{stat.val}</p>
              <p className="text-[10px] uppercase tracking-widest text-white/30">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-3">
          <button
            onClick={handleAdd}
            className="flex-1 rounded-full py-3 text-sm font-semibold tracking-widest text-white uppercase transition-all active:scale-[0.97]"
            style={{ background: product.gradient }}
            id={`collection-add-${product.id}`}
          >
            {added ? "✓ Added" : "Add to Cart"}
          </button>
          <Link
            href={`/#${product.id}`}
            className="flex items-center justify-center rounded-full border border-white/20 px-4 text-sm text-white/60 transition-all hover:border-white/50 hover:text-white"
            id={`collection-explore-${product.id}`}
          >
            Explore
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function CollectionPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load products from API:", err);
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  return (
    <>
      <Navbar />
      <main
        className="min-h-screen"
        style={{ background: "linear-gradient(160deg, #0a0a1a 0%, #0f1629 50%, #0a0a1a 100%)" }}
      >
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-16 pt-36 text-center">
          {/* Ambient glows */}
          <div className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="pointer-events-none absolute right-1/4 top-20 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/40"
          >
            ACQUA
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-black text-white md:text-7xl"
          >
            The Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-lg font-light text-white/60"
          >
            Three fragrances. Three facets of the Mediterranean. Each an olfactory
            journey into a world of artisanal luxury.
          </motion.p>
        </section>

        {/* Product Grid */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          {loading ? (
            <div className="flex justify-center py-24">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                <div className="absolute inset-0 rounded-full border-4 border-t-sky-400 border-r-amber-400 animate-spin" />
              </div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-sm font-semibold tracking-widest text-white/40 uppercase">No Fragrances in the Collection</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </section>

        {/* Gift Set CTA */}
        <section className="mx-auto max-w-4xl px-6 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 p-12 text-center"
            style={{ background: "linear-gradient(135deg, #0ea5e920, #f59e0b20, #6366f120)" }}
          >
            <div className="pointer-events-none absolute inset-0 opacity-20"
              style={{ background: "linear-gradient(135deg, #0ea5e9, #f59e0b, #6366f1)" }}
            />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              The Complete Experience
            </p>
            <h2 className="mb-4 text-4xl font-black text-white">Gift the Collection</h2>
            <p className="mx-auto mb-8 max-w-md text-base text-white/60">
              All three fragrances — BLU, ORO, and SCILLA — presented in a custom
              hand-crafted box. The definitive Mediterranean perfumery set.
            </p>
            <button
              className="glow-btn rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold tracking-widest text-white uppercase backdrop-blur-sm transition-all hover:bg-white/20"
              id="gift-set-btn"
            >
              Shop Gift Set — $365
            </button>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
