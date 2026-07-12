"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/10 text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <h3 className="gradient-text text-base font-semibold uppercase tracking-widest text-white">
              ACQUA
            </h3>
            <p className="text-sm leading-relaxed text-white/50">
              Artisanal Mediterranean perfumery. Bottled at the intersection of
              nature, myth, and craft.
            </p>
            {/* Social icons */}
            <div className="flex gap-4 pt-2">
              {["Instagram", "Pinterest", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-xs text-white/40 transition-all hover:border-white/40 hover:text-white/80"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Shop Scents */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Shop Scents
            </h4>
            <ul className="space-y-3">
              {[
                { name: "BLU — Marine", sub: "The breath of the sea" },
                { name: "ORO — Amber", sub: "Mediterranean gold" },
                { name: "SCILLA — Floral", sub: "Floral elegance" },
                { name: "Gift Sets", sub: "All three, curated" },
              ].map(({ name, sub }) => (
                <li key={name}>
                  <a href="#" className="group block transition-colors hover:text-white">
                    <span className="text-sm text-white/70 group-hover:text-white">{name}</span>
                    <span className="block text-xs text-white/30 group-hover:text-white/50">{sub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Support
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Shipping & Returns",
                "Fragrance Guide",
                "Sustainability",
                "Contact Atelier",
                "FAQ",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/50 transition-colors hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Fragrance Quiz */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Fragrance Profile
            </h4>
            <p className="text-sm text-white/50">
              Discover your signature scent. Take our 60-second quiz.
            </p>
            <a
              href="#"
              className="inline-block rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white/80 transition-all hover:border-white/60 hover:text-white"
            >
              Take the Quiz →
            </a>

            <div className="pt-4">
              <p className="mb-3 text-xs text-white/40 uppercase tracking-widest">
                Join the Inner Circle
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-white/40 focus:bg-white/10"
                  id="footer-email-input"
                />
                <button
                  className="glow-btn rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-white/20"
                  id="footer-subscribe-btn"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-white/5 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} ACQUA. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-white/30">
              <Link href="/admin" className="transition-colors hover:text-white/60">
                Admin Console
              </Link>
              {["Privacy Policy", "Terms of Service", "Cookie Preferences"].map(
                (item) => (
                  <a key={item} href="#" className="transition-colors hover:text-white/60">
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
