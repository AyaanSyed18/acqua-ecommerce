"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const stats = [
  { value: "3", label: "Fragrances" },
  { value: "12+", label: "Sourcing Countries" },
  { value: "44M", label: "Years of Amber" },
  { value: "100%", label: "Cruelty-Free" },
];

const principles = [
  {
    icon: "🌊",
    title: "Born from the Sea",
    description:
      "Our three fragrances are not marketing concepts. They are sensory memories: the sting of sea salt on warm skin, the scent of a Sicilian orange grove at dawn, the ghost of coastal wildflowers.",
  },
  {
    icon: "🔬",
    title: "Radical Transparency",
    description:
      "We publish the complete ingredient list for every fragrance — every synthetic molecule, every natural absolute, every sourcing origin. We believe luxury must be honest.",
  },
  {
    icon: "🌿",
    title: "Ethical Extraction",
    description:
      "Every natural ingredient is sourced from certified sustainable suppliers. We use headspace technology for marine notes, eliminating the need to harvest fragile ecosystems.",
  },
  {
    icon: "⏳",
    title: "Patience as a Material",
    description:
      "Our cinnamon is aged for 18 months. Our orris rhizomes cure for 3 years. Our amber formed over 44 million years. We don't rush the process. Complexity cannot be accelerated.",
  },
  {
    icon: "🏛️",
    title: "Mediterranean Heritage",
    description:
      "From the citrus groves of Sicily to the flower fields of Grasse, every ingredient has a geographic soul. We work with generational farming families who cultivate these ingredients as living tradition.",
  },
  {
    icon: "✦",
    title: "Modern Artisanship",
    description:
      "We combine the finest classical ingredients with precision synthetic molecules. Calone. Ambroxan. Galaxolide. Modern perfumery tools used with the restraint and intention of master craftspeople.",
  },
];

const team = [
  {
    name: "Martina Velasco",
    role: "Master Perfumer",
    bio: "Trained at Givaudan, Geneva. 22 years creating fragrances for the Mediterranean market. Creator of BLU.",
    initials: "MV",
    gradient: "linear-gradient(135deg, #0ea5e9, #0369a1)",
  },
  {
    name: "Lorenzo Auriemma",
    role: "Ingredient Sourcing Director",
    bio: "Third-generation Calabrian citrus farmer turned sourcing expert. Guarantees every natural is traceable to a field.",
    initials: "LA",
    gradient: "linear-gradient(135deg, #f59e0b, #b45309)",
  },
  {
    name: "Chiara D'Amico",
    role: "Creative Director",
    bio: "Former head of fragrance strategy at Acqua di Parma. Designed the visual language and brand identity of ACQUA.",
    initials: "CD",
    gradient: "linear-gradient(135deg, #c7d2fe, #6366f1)",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen"
        style={{ background: "linear-gradient(160deg, #06060f 0%, #0c0c1e 50%, #06060f 100%)" }}
      >
        {/* ── Hero / Manifesto ─────────────────────────────────────── */}
        <section className="relative overflow-hidden px-6 pb-32 pt-36 text-center">
          {/* Ambient blobs */}
          <div className="pointer-events-none absolute left-1/4 top-20 h-80 w-80 rounded-full bg-sky-500/8 blur-3xl" />
          <div className="pointer-events-none absolute right-1/4 top-20 h-80 w-80 rounded-full bg-amber-500/8 blur-3xl" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/40"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-5xl text-5xl font-black leading-tight text-white md:text-7xl"
          >
            Perfume is a{" "}
            <span className="gradient-text">place</span>
            {" "}you can return to.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mx-auto mt-8 max-w-2xl text-xl font-light leading-relaxed text-white/60"
          >
            ACQUA was born from a single question: what if a fragrance could
            make you feel the Mediterranean sun on your skin — even in December, even
            thousands of miles away?
          </motion.p>
        </section>

        {/* ── Stats bar ───────────────────────────────────────────── */}
        <section className="border-y border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="mx-auto max-w-4xl px-6 py-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <p className="gradient-text text-4xl font-black">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-white/40">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Founding Story ───────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-6 py-28">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                Founded 2019 — Palermo, Sicily
              </p>
              <h2 className="mb-6 text-4xl font-black text-white md:text-5xl">
                The Founding of the Brand
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-white/60">
                <p>
                  ACQUA began in a rented apartment in Palermo&apos;s Ballarò
                  market district. Three people: a perfumer, a farmer, and a designer.
                  A shared conviction that the Mediterranean coast — its light, its
                  salt, its wildflowers and golden orchards — deserved to be preserved
                  in fragrance.
                </p>
                <p>
                  The first iteration of BLU was rejected twelve times before the
                  marine accord was balanced correctly. ORO&apos;s amber base took
                  three sourcing trips to find a resinoid of sufficient quality. SCILLA
                  required a custom CO₂ extraction protocol before the lotus absolute
                  was right.
                </p>
                <p>
                  Six years later, nothing has changed about that commitment. Every
                  batch is still evaluated by the original three. Every ingredient
                  decision goes through a unanimous vote.
                </p>
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "2019", sub: "Founded in Palermo", gradient: "linear-gradient(135deg, #0ea5e9, #0369a1)" },
                  { label: "2021", sub: "First international distribution", gradient: "linear-gradient(135deg, #f59e0b, #b45309)" },
                  { label: "2022", sub: "Awarded Best Newcomer, Pitti Fragranze", gradient: "linear-gradient(135deg, #c7d2fe, #6366f1)" },
                  { label: "2024", sub: "3 fragrances, 40 countries", gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)" },
                ].map(({ label, sub, gradient }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 p-6"
                    style={{ background: gradient + "15" }}
                  >
                    <p className="text-3xl font-black text-white">{label}</p>
                    <p className="mt-1 text-xs text-white/50">{sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Principles ───────────────────────────────────────────── */}
        <section className="border-t border-white/10 bg-white/3 py-28">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                What We Believe
              </p>
              <h2 className="text-4xl font-black text-white md:text-5xl">
                Our Principles
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {principles.map((p, i) => (
                <motion.div
                  key={p.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition-all hover:border-white/25 hover:bg-white/10"
                >
                  <p className="mb-4 text-4xl">{p.icon}</p>
                  <h3 className="mb-3 text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-white/60">{p.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team ─────────────────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-6 py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              The People
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">
              The Atelier
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div
                  className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full text-2xl font-black text-white"
                  style={{ background: member.gradient }}
                >
                  {member.initials}
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="mb-3 text-sm text-white/40">{member.role}</p>
                <p className="text-sm leading-relaxed text-white/60">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <section className="mx-auto max-w-4xl px-6 pb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Experience It
            </p>
            <h2 className="mb-8 text-4xl font-black text-white">
              Begin Your Journey
            </h2>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/collection"
                className="glow-btn rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold tracking-widest text-white uppercase backdrop-blur-sm transition-all hover:bg-white/20"
                id="about-collection-btn"
              >
                Shop the Collection
              </Link>
              <Link
                href="/ingredients"
                className="rounded-full border border-white/10 px-8 py-4 text-sm font-medium tracking-wider text-white/60 transition-all hover:border-white/40 hover:text-white"
                id="about-ingredients-btn"
              >
                Explore Ingredients →
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
