import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ACQUA | Mediterranean Essence",
  description:
    "Discover ACQUA — a collection of artisanal luxury perfumes inspired by the raw beauty of the Mediterranean Sea. BLU, ORO, SCILLA.",
  keywords: ["luxury perfume", "Mediterranean fragrance", "ACQUA", "BLU", "ORO", "SCILLA"],
  openGraph: {
    title: "ACQUA | Mediterranean Essence",
    description: "Artisanal Mediterranean perfumes. Experience the sea.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased`}>
      <body className="min-h-screen">
        <CartProvider>
          {children}
          {/* Cart drawer is mounted globally so it persists across page navigations */}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
