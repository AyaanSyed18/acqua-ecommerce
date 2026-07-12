"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (index: number) => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function ProductCatalog({ products, onSelectProduct }: ProductCatalogProps) {
  const { addItem } = useCart();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleAdd = (product: Product) => {
    addItem(product, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <section className="relative bg-[#070712] py-24 md:py-36 overflow-hidden">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-violet-500/5 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-sky-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            ACQUA
          </p>
          <h2 className="mt-2 text-4xl font-black text-white md:text-5xl uppercase tracking-wider">
            Explore the Collection
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-light text-white/50">
            Discover our complete catalog of artisanal luxury fragrances. Interact with the bottles in 3D above or acquire your bottle below.
          </p>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:bg-white/10"
            >
              {/* Product Visual Watermark Header */}
              <div
                className="relative flex h-60 items-center justify-center overflow-hidden"
                style={{ background: product.gradient }}
              >
                {/* Visual rings */}
                {[120, 90, 60].map((size, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-110"
                    style={{ width: size, height: size }}
                  />
                ))}

                {product.productShotUrl ? (
                  <img
                    src={product.productShotUrl}
                    alt={product.name}
                    className="relative z-10 w-full h-full max-h-44 object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span
                    className="relative z-10 select-none text-7xl font-black text-white/20 transition-all duration-500 group-hover:scale-105 group-hover:text-white/35"
                    style={{ textShadow: `0 0 50px ${product.themeColor}` }}
                  >
                    {product.name}
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                  {product.features.map((feat) => (
                    <span
                      key={feat}
                      className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold text-white/90 backdrop-blur-sm"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Product Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-widest text-white uppercase">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/50">{product.subName}</p>
                  </div>
                  <span className="text-xl font-black text-white">{product.price}</span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/60">
                  {product.description}
                </p>

                {/* Specs section */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/5 pt-5 text-xs">
                  <div>
                    <span className="block text-white/30 uppercase tracking-wider text-[10px]">Longevity</span>
                    <span className="font-semibold text-white/80">{product.longevity}</span>
                  </div>
                  <div>
                    <span className="block text-white/30 uppercase tracking-wider text-[10px]">Sillage</span>
                    <span className="font-semibold text-white/80">{product.sillage}</span>
                  </div>
                </div>

                {/* Operations buttons */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    onClick={() => handleAdd(product)}
                    className="w-full rounded-full py-3 text-xs font-bold tracking-widest uppercase text-white transition-all duration-300 active:scale-[0.98]"
                    style={{ background: product.gradient }}
                  >
                    {addedIds[product.id] ? "✓ Added to Cart" : "Add to Cart"}
                  </button>

                  <button
                    onClick={() => onSelectProduct(idx)}
                    className="w-full rounded-full border border-white/20 bg-transparent py-3 text-xs font-semibold tracking-widest uppercase text-white/70 transition-all hover:border-white/40 hover:text-white"
                  >
                    Interact with Bottle ↑
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
