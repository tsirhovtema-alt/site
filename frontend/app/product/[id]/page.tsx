"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const { add } = useCart();

  useEffect(() => {
    setLoading(true);
    setAdded(false);
    Promise.all([
      api<Product>(`/api/public/products/${id}`),
      api<{ products: Product[] }>("/api/public/content"),
    ])
      .then(([prod, content]) => {
        setProduct(prod);
        setRelated(
          content.products
            .filter((p) => p.id !== prod.id)
            .slice(0, 8)
        );
      })
      .catch(() => setError("Товар не найден"))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAdd() {
    if (!product) return;
    add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleAddRelated(productId: number) {
    add(productId);
    setAddedIds((prev) => new Set(prev).add(productId));
    setTimeout(() => {
      setAddedIds((prev) => { const n = new Set(prev); n.delete(productId); return n; });
    }, 1200);
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-4">
        <div className="animate-pulse space-y-4">
          <div className="h-72 sm:h-96 rounded-3xl bg-white/20" />
          <div className="rounded-3xl bg-white p-6 space-y-3">
            <div className="h-7 w-2/3 rounded-xl bg-zinc-200" />
            <div className="h-4 w-1/4 rounded bg-zinc-200" />
            <div className="h-4 w-full rounded bg-zinc-200" />
            <div className="h-4 w-5/6 rounded bg-zinc-200" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-5xl mb-4">😢</div>
        <p className="text-white/70">{error || "Товар не найден"}</p>
        <Link href="/" className="mt-4 inline-block text-orange-400 hover:underline">← В каталог</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-3 pb-16 pt-4 sm:px-6">
      <Link href="/" className="mb-4 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors">
        ← Назад в каталог
      </Link>

      {/* Product card */}
      <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
        {/* Hero image with gradient fade */}
        <div className="relative">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-64 sm:h-96 object-cover"
          />
          {product.category && (
            <span className="absolute left-4 top-4 rounded-full bg-black/50 backdrop-blur px-3 py-1 text-xs font-semibold text-white">
              {product.category.title}
            </span>
          )}
          {/* Smooth fade into white content */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>

        {/* Content */}
        <div className="px-5 pb-6 sm:px-7 sm:pb-8 -mt-4 relative">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 leading-tight">
            {product.title}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">{product.weightGram} г</p>

          <p className="mt-4 text-zinc-600 text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Divider */}
          <div className="my-5 border-t border-zinc-100" />

          {/* Price + CTA */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-3xl font-extrabold text-zinc-900">{Number(product.price)} ₽</p>
              <p className="text-xs text-zinc-400 mt-0.5">за {product.weightGram} г</p>
            </div>
            <button
              onClick={handleAdd}
              className={`w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-white transition-all duration-300 shadow ${
                added
                  ? "bg-green-500 scale-95"
                  : "bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 hover:shadow-lg"
              }`}
            >
              {added ? "✓ Добавлено в корзину" : "+ В корзину"}
            </button>
          </div>

          {/* Delivery info */}
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-zinc-50 px-3 py-1.5 text-xs text-zinc-500">
              <span>🚚</span> Доставка 30–60 мин
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-zinc-50 px-3 py-1.5 text-xs text-zinc-500">
              <span>🏪</span> Самовывоз доступен
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-zinc-50 px-3 py-1.5 text-xs text-zinc-500">
              <span>💳</span> Наличные или карта
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-white">Также в каталоге</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.map((p) => {
              const isAdded = addedIds.has(p.id);
              return (
                <article key={p.id} className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-shadow flex flex-col">
                  <Link href={`/product/${p.id}`} className="block relative overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-28 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
                  </Link>
                  <div className="p-2.5 flex flex-col flex-1">
                    <Link href={`/product/${p.id}`}>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-900 hover:text-orange-500 transition-colors line-clamp-2 leading-snug">
                        {p.title}
                      </p>
                    </Link>
                    <p className="mt-1 text-xs text-zinc-400">{p.weightGram} г</p>
                    <p className="mt-0.5 text-sm font-bold text-zinc-900">{Number(p.price)} ₽</p>
                    <button
                      onClick={() => handleAddRelated(p.id)}
                      className={`mt-auto rounded-full py-1.5 text-xs font-bold text-white transition-all duration-300 ${
                        isAdded
                          ? "bg-green-500 scale-95"
                          : "bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90"
                      }`}
                    >
                      {isAdded ? "✓" : "+ В корзину"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
