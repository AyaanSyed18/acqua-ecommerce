"use client";

import { motion } from "framer-motion";
import { Ingredient } from "@/data/products";

interface IngredientCardProps {
  ingredient: Ingredient;
  index: number;
  themeColor: string;
}

const layerConfig = {
  top: {
    label: "Top Note",
    icon: "◈",
    bg: "bg-sky-500/10",
    border: "border-sky-500/30",
    text: "text-sky-300",
    dot: "bg-sky-400",
  },
  heart: {
    label: "Heart Note",
    icon: "◉",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    text: "text-violet-300",
    dot: "bg-violet-400",
  },
  base: {
    label: "Base Note",
    icon: "◎",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-300",
    dot: "bg-amber-400",
  },
};

export default function IngredientCard({
  ingredient,
  index,
  themeColor,
}: IngredientCardProps) {
  const layer = layerConfig[ingredient.layer];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/25 hover:bg-white/10"
    >
      {/* Subtle hover glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${themeColor}15 0%, transparent 60%)`,
        }}
      />

      {/* Header row */}
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white leading-tight">
            {ingredient.name}
          </h3>
          <p className="mt-1 text-xs text-white/40">{ingredient.origin}</p>
        </div>
        {/* Layer badge */}
        <span
          className={`flex-shrink-0 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${layer.bg} ${layer.border} ${layer.text}`}
        >
          {layer.icon} {layer.label}
        </span>
      </div>

      {/* Role */}
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">
        {ingredient.role}
      </p>

      {/* Divider */}
      <div className="mb-3 h-px bg-white/5" />

      {/* Description */}
      <p className="text-sm leading-relaxed text-white/60">
        {ingredient.description}
      </p>

      {/* Extraction method */}
      <div className="mt-4 flex items-center gap-2">
        <div className={`h-1.5 w-1.5 rounded-full ${layer.dot}`} />
        <p className="text-[11px] text-white/30 italic">{ingredient.extraction}</p>
      </div>
    </motion.div>
  );
}
