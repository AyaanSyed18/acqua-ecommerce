"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
}

/** A single text panel that fades in at [fadeIn] and fades out at [fadeOut] (0-1 scroll progress) */
function TextPanel({
  scrollYProgress,
  fadeIn,
  peak,
  fadeOut,
  title,
  subtitle,
  align = "left",
  large = false,
}: {
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  fadeIn: number;
  peak: number;
  fadeOut: number;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  large?: boolean;
}) {
  const opacity = useTransform(
    scrollYProgress,
    [fadeIn, peak, fadeOut - 0.03, fadeOut],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [fadeIn, peak],
    [40, 0]
  );

  const alignClass =
    align === "center"
      ? "items-center text-center"
      : align === "right"
      ? "items-end text-right"
      : "items-start text-left";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-8 md:px-20 lg:px-32 ${alignClass}`}
    >
      <h2
        className={`font-bold leading-none tracking-tight drop-shadow-2xl ${
          large
            ? "text-6xl md:text-8xl lg:text-[10rem]"
            : "text-4xl md:text-6xl lg:text-7xl"
        }`}
        style={{ textShadow: "0 4px 32px rgba(0,0,0,0.4)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 max-w-md text-lg font-light leading-relaxed text-white/80 md:text-xl"
          style={{ textShadow: "0 2px 16px rgba(0,0,0,0.5)" }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function ProductTextOverlays({ product }: ProductTextOverlaysProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  return (
    // Must overlay exactly on top of the scroll wrapper — use absolute positioning from parent
    <div
      ref={wrapperRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      <div className="sticky top-0 h-screen">
        {/* Section 1 — Large hero title: 0%–20% */}
        <TextPanel
          scrollYProgress={scrollYProgress}
          fadeIn={0}
          peak={0.05}
          fadeOut={0.18}
          title={product.section1.title}
          subtitle={product.section1.subtitle}
          align="left"
          large
        />

        {/* Section 2 — Fresh take: 22%–45% */}
        <TextPanel
          scrollYProgress={scrollYProgress}
          fadeIn={0.2}
          peak={0.27}
          fadeOut={0.44}
          title={product.section2.title}
          subtitle={product.section2.subtitle}
          align="right"
        />

        {/* Section 3 — Crystal: 47%–70% */}
        <TextPanel
          scrollYProgress={scrollYProgress}
          fadeIn={0.46}
          peak={0.53}
          fadeOut={0.69}
          title={product.section3.title}
          subtitle={product.section3.subtitle}
          align="left"
        />

        {/* Section 4 — CTA: 72%–100% */}
        <TextPanel
          scrollYProgress={scrollYProgress}
          fadeIn={0.71}
          peak={0.78}
          fadeOut={0.97}
          title={product.section4.title}
          subtitle={product.section4.subtitle}
          align="center"
          large
        />


      </div>
    </div>
  );
}
