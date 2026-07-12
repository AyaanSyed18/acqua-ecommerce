"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

interface NavbarProps {
  onShopClick?: () => void;
}

export default function Navbar({ onShopClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/40 backdrop-blur-xl shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="navIconGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#FBBF24" />
              </linearGradient>
            </defs>
            <rect x="13" y="12" width="10" height="18" rx="3" stroke="url(#navIconGrad)" strokeWidth="1.5" fill="none" />
            <rect x="15" y="7" width="6" height="6" rx="1.5" stroke="url(#navIconGrad)" strokeWidth="1.5" fill="none" />
            <rect x="14" y="4" width="8" height="4" rx="2" fill="url(#navIconGrad)" opacity="0.8" />
            <path d="M5 22 Q8 19 11 22 Q14 25 17 22" stroke="url(#navIconGrad)" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
            <circle cx="30" cy="18" r="3" fill="url(#navIconGrad)" opacity="0.7" />
          </svg>
          <span
            className="gradient-text text-lg font-semibold tracking-widest uppercase transition-opacity group-hover:opacity-80"
            style={{ letterSpacing: "0.15em" }}
          >
            ACQUA
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Collection", href: "/collection" },
            { label: "Ingredients", href: "/ingredients" },
            { label: "About", href: "/about" },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium tracking-wider text-white/70 transition-colors hover:text-white uppercase"
              style={{ letterSpacing: "0.1em" }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right: Shop + Cart */}
        <div className="flex items-center gap-3">
          <button
            onClick={onShopClick}
            className="glow-btn hidden sm:block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-widest text-white uppercase backdrop-blur-sm transition-all hover:bg-white/20"
            style={{ letterSpacing: "0.12em" }}
            id="navbar-shop-btn"
          >
            Shop Collection
          </button>

          {/* Cart button */}
          <button
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20"
            id="navbar-cart-btn"
            aria-label={`Open cart (${itemCount} items)`}
          >
            {/* Cart icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>

            {/* Badge */}
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-black text-black">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
