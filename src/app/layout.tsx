import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import LayoutWrapper from "@/components/LayoutWrapper";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Aroma Multicuisine | Multi Cuisine Served (North Indian / Chinese / Tandoor / Mughlai)",
  description: "Experience the ultimate in premium fine dining, North Indian, Chinese, Tandoor & Mughlai cuisines. Book tables and order online at Aroma Multicuisine Jamshedpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-zinc-900 font-sans selection:bg-gold-200/50 selection:text-gold-800">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
