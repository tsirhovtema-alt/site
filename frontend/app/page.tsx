"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { BannerSkeleton, ProductSkeleton } from "@/components/Skeleton";
import { api } from "@/lib/api";
import type { Banner, Category, Product } from "@/lib/types";

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState<number | "all">("all");
  const [search, setSearch] = useState("");
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [bannerIndex, setBannerIndex] = useState(0);
  const { add, count } = useCart();

  useEffect(() => {
    api<{ categories: Category[]; products: Product[]; banners: Banner[] }>("/api/public/content")
      .then((data) => {
        setCategories(data.categories);
        setProducts(data.products);
        setBanners(data.banners);
      })
      .catch(() => setError("Не удалось загрузить данные. Проверьте подключение."))
      .finally(() => setLoading(false));
  }, []);

  // Auto-rotate banners every 4 s
  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => setBannerIndex((i) => (i + 1) % banners.length), 4000);
    return () => clearInterval(t);
  }, [banners.length]);

  const filteredProducts = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.categoryId === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  function handleAdd(productId: number) {
    add(productId);
    setAddedIds((prev) => new Set(prev).add(productId));
    setTimeout(() => setAddedIds((prev) => { const next = new Set(prev); next.delete(productId); return next; }), 1200);
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex flex-col gap-5 p-3 sm:p-6 pb-24">
      {/* Banner slider */}
      {loading ? (
        <BannerSkeleton />
      ) : banners.length > 0 ? (
        <section className="relative overflow-hidden rounded-3xl">
          {/* Slides */}
          <div className="relative h-[200px] sm:h-[300px] lg:h-[360px]">
            {banners.map((b, i) => (
              <img
                key={b.id}
                src={b.imageUrl}
                alt="Баннер"
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                style={{
                  opacity: i === bannerIndex ? 1 : 0,
                  objectPosition: b.position ?? "center center",
                }}
              />
            ))}
          </div>

          {/* Dots indicator */}
          {banners.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setBannerIndex(i)}
                  aria-label={`Баннер ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === bannerIndex
                      ? "w-6 bg-white shadow"
                      : "w-2 bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск по товарам…"
          className="w-full rounded-2xl bg-white pl-9 pr-4 py-3 text-sm shadow-sm outline-none ring-1 ring-zinc-200 focus:ring-orange-400 transition"
        />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory("all")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            activeCategory === "all"
              ? "bg-orange-500 text-white shadow"
              : "bg-white text-zinc-700 shadow hover:bg-zinc-50"
          }`}
        >
          Все
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeCategory === cat.id
                ? "bg-orange-500 text-white shadow"
                : "bg-white text-zinc-700 shadow hover:bg-zinc-50"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-2xl bg-red-50 p-4 text-red-600 text-sm">{error}</div>
      )}

      {/* Products grid */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)
          : filteredProducts.length === 0
          ? (
            <p className="col-span-full text-center text-zinc-500 py-12">
              {search ? "Ничего не найдено" : "Нет товаров в этой категории"}
            </p>
          )
          : filteredProducts.map((product) => {
              const added = addedIds.has(product.id);
              return (
                <article key={product.id} className="group overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-xl transition-shadow flex flex-col">
                  <Link href={`/product/${product.id}`} className="block relative overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="h-40 sm:h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Smooth fade from image into white card content */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent" />
                  </Link>
                  <div className="p-3 sm:p-4 flex flex-col flex-1">
                    <Link href={`/product/${product.id}`}>
                      <h2 className="text-base sm:text-lg font-bold text-zinc-900 hover:text-orange-500 transition-colors">
                        {product.title}
                      </h2>
                    </Link>
                    <p className="text-xs text-zinc-400 mt-0.5">{product.weightGram} г</p>
                    <p className="mt-1 text-base font-bold text-zinc-900">{Number(product.price)} ₽</p>
                    <button
                      onClick={() => handleAdd(product.id)}
                      className={`mt-auto rounded-full px-4 py-2 text-sm font-bold text-white transition-all duration-300 ${
                        added
                          ? "bg-green-500 scale-95"
                          : "bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90"
                      }`}
                    >
                      {added ? "✓ Добавлено" : "+ В корзину"}
                    </button>
                  </div>
                </article>
              );
            })}
      </section>

      {/* Floating cart button (mobile) */}
      {count > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 sm:hidden">
          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white shadow-2xl"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Корзина · {count}
          </Link>
        </div>
      )}
    </main>
  );
}
