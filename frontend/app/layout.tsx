import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { ContactButton } from "@/components/ContactButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Рыбное Царство — доставка морепродуктов",
  description: "Свежие морепродукты с доставкой за 30–60 минут. Креветки, раки, мидии, рыба.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="fixed inset-0 -z-10 bg-white" aria-hidden="true" />
        <CartProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <ContactButton />
        </CartProvider>
      </body>
    </html>
  );
}
