"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function CartPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { items, remove, changeQty, getTotal } = useCart();

  useEffect(() => {
    api<{ products: Product[]; categories: unknown[]; banners: unknown[] }>("/api/public/content")
      .then((data) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, []);

  const enriched = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((e): e is { item: typeof e.item; product: Product } => !!e.product);

  const total = getTotal(products);

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl p-4">
        <div className="h-8 w-32 rounded bg-zinc-200 animate-pulse mb-6" />
        {[1, 2].map((i) => (
          <div key={i} className="rounded-2xl bg-white p-4 shadow mb-3 animate-pulse">
            <div className="flex gap-4">
              <div className="h-20 w-20 rounded-xl bg-zinc-200" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-2/3 rounded bg-zinc-200" />
                <div className="h-4 w-1/4 rounded bg-zinc-200" />
              </div>
            </div>
          </div>
        ))}
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl p-4 text-center py-20">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-zinc-800">Корзина пуста</h1>
        <p className="mt-2 text-zinc-500">Добавьте товары из каталога</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-semibold text-white">
          В каталог
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl p-4 pb-10">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/" className="text-zinc-400 hover:text-zinc-600 transition-colors">
          ← Назад
        </Link>
        <h1 className="text-2xl font-bold text-zinc-900">Корзина</h1>
      </div>

      <div className="space-y-3">
        {enriched.map(({ item, product }) => (
          <div key={item.productId} className="rounded-2xl bg-white p-3 shadow-sm">
            <div className="flex items-start gap-3">
              <Link href={`/product/${product.id}`} className="flex-shrink-0">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-16 w-16 rounded-xl object-cover sm:h-20 sm:w-20"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-zinc-900 leading-tight line-clamp-2">{product.title}</p>
                  <button
                    onClick={() => remove(item.productId)}
                    className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-xs text-zinc-400 hover:bg-red-50 hover:text-red-400 transition"
                    title="Удалить"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-0.5 text-xs text-zinc-400">{product.weightGram} г</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => item.quantity > 1 ? changeQty(item.productId, item.quantity - 1) : remove(item.productId)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 font-bold text-zinc-600 hover:bg-zinc-200 transition"
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => changeQty(item.productId, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 font-bold text-zinc-600 hover:bg-zinc-200 transition"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-sm font-bold text-zinc-900">
                    {(Number(product.price) * item.quantity).toFixed(0)} ₽
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex justify-between text-lg font-bold text-zinc-900">
          <span>Итого</span>
          <span>{total.toFixed(0)} ₽</span>
        </div>
        <Link
          href="/checkout"
          className="mt-4 block w-full rounded-full bg-gradient-to-r from-orange-500 to-red-500 py-3 text-center font-bold text-white shadow hover:opacity-90 transition"
        >
          Оформить заказ
        </Link>
      </div>
    </main>
  );
}
