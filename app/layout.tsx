import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LinkAja - #SemuaBisa",
  description:
    "LinkAja adalah solusi pembayaran digital Indonesia yang aman, cepat, dan terpercaya. Transfer uang, bayar tagihan, beli pulsa, dan lebih banyak lagi.",
  icons: {
    icon: "/LogoLinkAja.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
