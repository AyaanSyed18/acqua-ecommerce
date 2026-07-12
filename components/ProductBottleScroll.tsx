"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll } from "framer-motion";
import { Product } from "@/data/products";

interface ProductBottleScrollProps {
  product: Product;
}

/** Total frames available in each fragrance folder */
const TOTAL_FRAMES = 192;

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const loadedCountRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  /** Draw a frame centred with "contain" fit, operating in CSS-pixel space */
  const drawFrameCentered = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[index];
    if (!canvas || !ctx || !img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    // Work in CSS pixels (context transform is already set to dpr scale)
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // "contain" fit — preserve aspect ratio, centre in viewport
    const scale = Math.min(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) / 2;
    const offsetY = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, []);

  /** Schedule a draw via rAF */
  const scheduleDrawCentered = useCallback(
    (index: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrameCentered(index);
        rafRef.current = null;
      });
    },
    [drawFrameCentered]
  );

  /** Resize canvas backing store to physical pixels, then set CSS-px transform */
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    // After setting width/height the context resets — re-apply DPR scale
    // so all subsequent draw calls use CSS-pixel coordinates
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    scheduleDrawCentered(frameIndexRef.current);
  }, [scheduleDrawCentered]);

  /** Preload all frames */
  useEffect(() => {
    imagesRef.current = [];
    loadedCountRef.current = 0;

    const frameNumbers = Array.from({ length: TOTAL_FRAMES }, (_, i) =>
      String(i + 1).padStart(3, "0")
    );

    frameNumbers.forEach((num, i) => {
      const img = new Image();
      img.src = `${product.folderPath}/frame_${num}.jpg`;
      img.onload = () => {
        loadedCountRef.current += 1;
        // Draw first frame as soon as it's ready
        if (i === 0) scheduleDrawCentered(0);
      };
      imagesRef.current[i] = img;
    });

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [product.folderPath, scheduleDrawCentered]);

  /** Canvas resize observer */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    resizeCanvas();

    const ro = new ResizeObserver(() => resizeCanvas());
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [resizeCanvas]);

  /** Subscribe to scroll progress → frame index */
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      const newIndex = Math.round(clamped * (TOTAL_FRAMES - 1));
      if (newIndex !== frameIndexRef.current) {
        frameIndexRef.current = newIndex;
        scheduleDrawCentered(newIndex);
      }
    });
    return unsubscribe;
  }, [scrollYProgress, scheduleDrawCentered]);

  return (
    /* Tall scroll wrapper — sticky child inside */
    <div ref={wrapperRef} className="relative h-[500vh]">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          aria-label={`${product.name} perfume bottle animation`}
          style={{ display: "block" }}
        />
      </div>
    </div>
  );
}
