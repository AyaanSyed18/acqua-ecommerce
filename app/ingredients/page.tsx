"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import { Ingredient } from "@/data/products";
import IngredientCard from "@/components/IngredientCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const layerOrder: Array<Ingredient["layer"]> = ["top", "heart", "base"];

const layerMeta = {
  top: {
    label: "Top Notes",
    subtitle: "The first impression — volatile, bright, lasting 15–30 minutes",
    icon: "◈",
    color: "text-sky-300",
  },
  heart: {
    label: "Heart Notes",
    subtitle: "The soul of the fragrance — emerging after 20 minutes, lasting hours",
    icon: "◉",
    color: "text-violet-300",
  },
  base: {
    label: "Base Notes",
    subtitle: "The memory — rich, deep molecules that anchor and fix the scent",
    icon: "◎",
    color: "text-amber-300",
  },
};

const origins = [
  { place: "Reggio Calabria, Italy", note: "IGP Bergamot — the finest citrus in the world", product: "ORO & BLU" },
  { place: "Catania, Sicily, Italy", note: "Cold-pressed sweet orange from volcanic basalt soil", product: "ORO" },
  { place: "Grasse, France", note: "Violet Leaf Absolute — perfume capital of the world", product: "SCILLA" },
  { place: "Karnataka, India", note: "30-year-aged Santalum album heartwood", product: "ORO" },
  { place: "Tuscany, Italy", note: "Orris Butter from 3-year-dried Iris pallida", product: "SCILLA" },
  { place: "Brittany, France", note: "Certified Atlantic Seaweed Absolute", product: "BLU" },
  { place: "Nile Delta, Egypt", note: "CO₂-extracted Lotus Absolute", product: "SCILLA" },
];

export default function IngredientsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const product = products[activeTab];

  const byLayer = (layer: Ingredient["layer"]) =>
    product.ingredients.filter((i) => i.layer === layer);

  return (
    <>
      <Navbar />
      <main
        className="min-h-screen"
        style={{ background: "linear-gradient(160deg, #080810 0%, #0d1020 60%, #080810 100%)" }}
      >
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-6 pb-24 pt-36">
          <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[600px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/40"
            >
              Transparency in Every Drop
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-black text-white md:text-7xl"
            >
              The Alchemist&apos;s
              <br />
              <span className="gradient-text">Notebook</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-white/60"
            >
              We believe luxury demands complete transparency. Below is every
              ingredient — its origin, how it was extracted, and exactly what role it
              plays in each of our three fragrances.
            </motion.p>
          </div>
        </section>

        {/* ── Tab switcher ──────────────────────────────────────────── */}
        <section className="sticky top-[73px] z-30 border-b border-white/10 bg-black/40 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl justify-center px-6">
            <div className="flex gap-1 py-3">
              {products.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(i)}
                  className={`relative rounded-full px-6 py-2.5 text-sm font-semibold uppercase tracking-widest transition-all ${
                    activeTab === i ? "text-white" : "text-white/40 hover:text-white/70"
                  }`}
                  id={`ingredient-tab-${p.id}`}
                >
                  {activeTab === i && (
                    <motion.div
                      layoutId="ingredientTabBg"
                      className="absolute inset-0 rounded-full"
                      style={{ background: p.gradient }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Fragrance identity strip ──────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.section
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-7xl px-6 pt-16 pb-8"
          >
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-4xl font-black text-white md:text-5xl">
                  {product.name}
                </h2>
                <p className="mt-1 text-lg text-white/50">{product.subName}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[product.family, product.concentration].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredient count by layer */}
              <div className="flex gap-6">
                {layerOrder.map((layer) => {
                  const count = byLayer(layer).length;
                  const meta = layerMeta[layer];
                  return (
                    <div key={layer} className="text-center">
                      <p className={`text-2xl font-black ${meta.color}`}>{count}</p>
                      <p className="text-[10px] uppercase tracking-widest text-white/30">
                        {layer}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Fragrance Pyramid Visual ─────────────────────────── */}
            <div className="mt-12 flex flex-col gap-2">
              {layerOrder.map((layer) => {
                const meta = layerMeta[layer];
                const layerIngredients = byLayer(layer);
                const widths = { top: "w-1/3", heart: "w-2/3", base: "w-full" };
                return (
                  <div key={layer} className="flex items-start gap-6">
                    {/* Pyramid bar */}
                    <div className="flex flex-1 flex-col items-center">
                      <div
                        className={`${widths[layer]} mx-auto h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center gap-2 transition-all duration-300`}
                        style={{ background: `${product.themeColor}15` }}
                      >
                        <span className={`text-sm ${meta.color}`}>{meta.icon}</span>
                        <span className={`text-xs font-semibold ${meta.color}`}>
                          {meta.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-center text-[10px] text-white/30">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Ingredients by layer ─────────────────────────────── */}
            <div className="mt-20 space-y-20">
              {layerOrder.map((layer) => {
                const meta = layerMeta[layer];
                const layerIngredients = byLayer(layer);
                if (layerIngredients.length === 0) return null;
                return (
                  <div key={layer}>
                    <div className="mb-8 flex items-center gap-4">
                      <span className={`text-2xl ${meta.color}`}>{meta.icon}</span>
                      <div>
                        <h3 className={`text-2xl font-black ${meta.color}`}>
                          {meta.label}
                        </h3>
                        <p className="text-sm text-white/40">{meta.subtitle}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {layerIngredients.map((ingredient, i) => (
                        <IngredientCard
                          key={ingredient.name}
                          ingredient={ingredient}
                          index={i}
                          themeColor={product.themeColor}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        </AnimatePresence>

        {/* ── Global Sourcing Map ───────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="border-t border-white/10 pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                Provenance
              </p>
              <h2 className="text-4xl font-black text-white">
                Where Our Ingredients Come From
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {origins.map((origin, i) => (
                <motion.div
                  key={origin.place}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">📍</span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
                      {origin.product}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-white">{origin.place}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/50">
                    {origin.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Philosophy callout ───────────────────────────────────── */}
        <section className="mx-auto max-w-4xl px-6 pb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-12 backdrop-blur-sm"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Our Commitment
            </p>
            <h2 className="mb-6 text-3xl font-black text-white">
              No hidden ingredients. Ever.
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-white/60">
              Every synthetic molecule is listed. Every natural ingredient is traced to
              its source. We believe the luxury of perfume should never come at the
              expense of the ocean, the forest, or the skin.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: "🌿", label: "100% Cruelty-Free", sub: "No animal testing, ever" },
                { icon: "♻️", label: "Eco Sourcing", sub: "All naturals sustainably certified" },
                { icon: "🔬", label: "Full Disclosure", sub: "Every molecule named" },
              ].map(({ icon, label, sub }) => (
                <div key={label} className="text-center">
                  <p className="text-3xl">{icon}</p>
                  <p className="mt-2 text-sm font-semibold text-white">{label}</p>
                  <p className="text-xs text-white/40">{sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
