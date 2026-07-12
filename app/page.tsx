"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { products as mockProducts, type Product } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import ProductCatalog from "@/components/ProductCatalog";

/** Page-level transition variants */
const pageVariants: Variants = {
  initial: { opacity: 0, scale: 0.97 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    transition: { duration: 0.45, ease: [0.55, 0, 1, 0.45] as [number, number, number, number] },
  },
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const buyNowRef = useRef<HTMLDivElement>(null);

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

  const product = products[currentIndex];

  // Scroll reset on fragrance change
  useEffect(() => {
    if (products.length > 0) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [currentIndex, products.length]);

  // Update CSS variable so body bg transitions smoothly
  useEffect(() => {
    if (product) {
      document.documentElement.style.setProperty(
        "--product-gradient",
        product.gradient
      );
      document.body.style.background = product.gradient;
    }
  }, [product?.gradient]);

  const goNext = () => setCurrentIndex((i) => Math.min(i + 1, products.length - 1));
  const goPrev = () => setCurrentIndex((i) => Math.max(i - 1, 0));

  const scrollToBuyNow = () => {
    buyNowRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectProduct = (index: number) => {
    setCurrentIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#0a0a1a] text-white">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl animate-pulse" />
        <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-white/5" />
          <div className="absolute inset-0 rounded-full border-4 border-t-sky-400 border-r-amber-400 animate-spin" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40 animate-pulse">
          ACQUA
        </p>
        <h2 className="mt-2 text-lg font-light tracking-wider text-white/80">
          Loading the essence...
        </h2>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a1a] text-white">
        <p className="text-sm font-semibold tracking-widest text-white/60 uppercase">No Fragrances Available</p>
      </div>
    );
  }

  return (
    <>
      <Navbar onShopClick={scrollToBuyNow} />

      {/* ── Fixed Prev/Next arrows ─────────────────────────────────── */}
      <div className="pointer-events-none fixed inset-y-0 left-0 z-40 flex items-center pl-4">
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className={`pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed`}
          aria-label="Previous fragrance"
          id="prev-frag-btn"
        >
          ←
        </button>
      </div>
      <div className="pointer-events-none fixed inset-y-0 right-0 z-40 flex items-center pr-4">
        <button
          onClick={goNext}
          disabled={currentIndex === products.length - 1}
          className={`pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed`}
          aria-label="Next fragrance"
          id="next-frag-btn"
        >
          →
        </button>
      </div>

      {/* ── Fixed Bottom Pill Nav ──────────────────────────────────── */}
      <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2">
        <div className="flex items-center gap-1 overflow-hidden rounded-full border border-white/20 bg-black/30 px-2 py-2 backdrop-blur-xl">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(i)}
              className={`relative rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all ${
                currentIndex === i
                  ? "text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
              id={`nav-pill-${p.id}`}
              aria-label={`Switch to ${p.name}`}
            >
              {currentIndex === i && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: p.gradient }}
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative z-10">{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Content with AnimatePresence (Scroll Bottle and Text Only) ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* ── Scroll Experience ─────────────────────────────────── */}
          <div className="relative">
            <ProductBottleScroll product={product} />
            <ProductTextOverlays product={product} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ── Constant UI: Product Catalog (Does NOT change with active product) ── */}
      <div ref={buyNowRef}>
        <ProductCatalog products={products} onSelectProduct={handleSelectProduct} />
      </div>

      <Footer />
    </>
  );
}
