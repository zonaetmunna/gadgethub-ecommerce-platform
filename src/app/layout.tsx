import { CartSync } from "@/components/cart/cart-sync";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import "./globals.css";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GadgetHub - Premium Mobile Accessories",
  description:
    "Discover premium mobile accessories including headphones, chargers, cables, LED lights, and mini printers.",
  keywords:
    "mobile accessories, headphones, chargers, cables, LED lights, mini printers",
  authors: [{ name: "GadgetHub Team" }],
  openGraph: {
    title: "GadgetHub - Premium Mobile Accessories",
    description:
      "Discover premium mobile accessories including headphones, chargers, cables, LED lights, and mini printers.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <QueryProvider>
              <Navbar />

              <CartSync />
              <div className="min-h-screen flex flex-col bg-black">
                {children}
              </div>
              <Footer />

              <Toaster />
            </QueryProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
