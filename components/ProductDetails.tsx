"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface ProductDetailsProps {
  product: Product;
}

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      {/* Subtle background shimmer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{ background: product.gradient }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* ── Details Section ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center"
        >
          {/* Text */}
          <div className="order-2 lg:order-1">
            <motion.p
              variants={fadeUpVariant}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/40"
            >
              The Fragrance
            </motion.p>
            <motion.h2
              variants={fadeUpVariant}
              className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              {product.detailsSection.title}
            </motion.h2>
            <motion.p
              variants={fadeUpVariant}
              className="text-lg font-light leading-relaxed text-white/70"
            >
              {product.detailsSection.description}
            </motion.p>

            {/* Feature pills */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-8 flex flex-wrap gap-3"
            >
              {product.features.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                >
                  {f}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Visual — large first-frame still image */}
          <motion.div
            variants={fadeUpVariant}
            className="order-1 flex items-center justify-center lg:order-2"
          >
            <div
              className="relative h-80 w-80 overflow-hidden rounded-full md:h-96 md:w-96"
              style={{
                background: `radial-gradient(circle at 60% 40%, ${product.themeColor}40 0%, transparent 70%), ${product.gradient}`,
                boxShadow: `0 0 80px ${product.themeColor}40, 0 0 160px ${product.themeColor}20`,
              }}
            >
              {/* Decorative rings */}
              {[1, 2, 3].map((ring) => (
                <div
                  key={ring}
                  className="absolute inset-0 rounded-full border border-white/10"
                  style={{ margin: `${ring * 16}px` }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-7xl font-black tracking-tighter text-white/20"
                  style={{ textShadow: `0 0 40px ${product.themeColor}` }}
                >
                  {product.name}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Craftsmanship Section ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-32 grid grid-cols-1 gap-12 border-t border-white/10 pt-24 lg:grid-cols-3"
        >
          <motion.div variants={fadeUpVariant} className="lg:col-span-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
              Craftsmanship
            </p>
            <h3 className="text-3xl font-bold text-white md:text-4xl">
              {product.craftsmanshipSection.title}
            </h3>
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            className="lg:col-span-2 flex items-center"
          >
            <p className="text-lg font-light leading-relaxed text-white/70">
              {product.craftsmanshipSection.description}
            </p>
          </motion.div>
        </motion.div>

        {/* ── Stats Row ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid grid-cols-3 gap-4"
        >
          {product.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariant}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
            >
              <p className="text-3xl font-black text-white md:text-4xl">{stat.val}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-white/40">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
