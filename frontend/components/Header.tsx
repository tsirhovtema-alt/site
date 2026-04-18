"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200/70 shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-3 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-1.5 font-bold text-zinc-900 min-w-0">
          <span className="flex-shrink-0 text-2xl">🦐</span>
          <span className="truncate text-sm sm:text-xl">
            <span className="sm:hidden">ЦАРСТВО</span>
            <span className="hidden sm:inline">РЫБНОЕ ЦАРСТВО</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 sm:flex">
          <Link href="/" className="hover:text-zinc-900 transition-colors">Каталог</Link>
          <Link href="/about" className="hover:text-zinc-900 transition-colors">О нас</Link>
          <Link href="/cart" className="hover:text-zinc-900 transition-colors">Доставка</Link>
        </nav>

        <Link
          href="/cart"
          className="relative flex flex-shrink-0 items-center gap-2 rounded-full bg-orange-500 px-3 sm:px-4 py-2 text-sm font-bold text-white shadow hover:bg-orange-600 transition-colors"
        >
          <svg className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span className="hidden sm:inline">Корзина</span>
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
