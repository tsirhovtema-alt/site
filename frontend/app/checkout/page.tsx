"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { YandexCaptcha } from "@/components/YandexCaptcha";
import { useCart } from "@/components/CartProvider";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

const SITE_KEY = process.env.NEXT_PUBLIC_YANDEX_CAPTCHA_KEY ?? "dev";

export default function CheckoutPage() {
  const { items, clear, getTotal } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryType, setDeliveryType] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [paymentType, setPaymentType] = useState<"CASH" | "CARD">("CASH");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState<number | null>(null);
  const [cfToken, setCfToken] = useState("");
  const turnstileRef = useRef<{ reset: () => void } | null>(null);

  useEffect(() => {
    api<{ products: Product[]; categories: unknown[]; banners: unknown[] }>("/api/public/content").then((data) =>
      setProducts(data.products)
    );
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await api<{ orderId: number }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customerName: name,
          phone,
          address: deliveryType === "DELIVERY" ? address : undefined,
          deliveryType,
          paymentType: deliveryType === "DELIVERY" ? paymentType : undefined,
          items,
          cfToken,
        }),
      });
      clear();
      setOrderId(result.orderId);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Ошибка оформления заказа");
      turnstileRef.current?.reset();
      setCfToken("");
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <main className="mx-auto max-w-md p-4 py-20 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-2xl font-bold text-zinc-900">Заказ #{orderId} принят!</h1>
        <p className="mt-2 text-zinc-500">Мы скоро свяжемся с вами для подтверждения.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-semibold text-white">
          На главную
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-md p-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold">Корзина пуста</h1>
        <Link href="/" className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-semibold text-white">
          В каталог
        </Link>
      </main>
    );
  }

  const total = getTotal(products);

  return (
    <main className="mx-auto max-w-xl p-4 pb-10">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/cart" className="text-zinc-400 hover:text-zinc-600 transition-colors">← Корзина</Link>
        <h1 className="text-2xl font-bold text-zinc-900">Оформление заказа</h1>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {/* Contact */}
        <section className="rounded-2xl bg-white p-4 shadow-sm space-y-3">
          <h2 className="font-semibold text-zinc-800">Контактные данные</h2>
          <div>
            <label className="text-xs font-medium text-zinc-500 mb-1 block">Имя *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Иван Иванов"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-500 mb-1 block">Телефон *</label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (999) 999-99-99"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition"
            />
          </div>
        </section>

        {/* Delivery */}
        <section className="rounded-2xl bg-white p-4 shadow-sm space-y-3">
          <h2 className="font-semibold text-zinc-800">Способ получения</h2>
          <div className="grid grid-cols-2 gap-2">
            {(["DELIVERY", "PICKUP"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setDeliveryType(type)}
                className={`rounded-xl border-2 py-3 text-sm font-semibold transition ${
                  deliveryType === type
                    ? "border-orange-500 bg-orange-50 text-orange-600"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300"
                }`}
              >
                {type === "DELIVERY" ? "🚚 Доставка" : "🏪 Самовывоз"}
              </button>
            ))}
          </div>

          {deliveryType === "DELIVERY" && (
            <div>
              <label className="text-xs font-medium text-zinc-500 mb-1 block">Адрес доставки *</label>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="ул. Пушкина, д. 1, кв. 10"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition"
              />
            </div>
          )}
        </section>

        {/* Payment */}
        {deliveryType === "DELIVERY" && (
          <section className="rounded-2xl bg-white p-4 shadow-sm space-y-3">
            <h2 className="font-semibold text-zinc-800">Оплата</h2>
            <div className="grid grid-cols-2 gap-2">
              {(["CASH", "CARD"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setPaymentType(type)}
                  className={`rounded-xl border-2 py-3 text-sm font-semibold transition ${
                    paymentType === type
                      ? "border-orange-500 bg-orange-50 text-orange-600"
                      : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300"
                  }`}
                >
                  {type === "CASH" ? "💵 Наличными" : "💳 Картой"}
                </button>
              ))}
            </div>
            <p className="text-xs text-zinc-400">Оплата курьеру при получении</p>
          </section>
        )}

        {/* Summary */}
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex justify-between font-semibold text-zinc-800 mb-3">
            <span>Итого</span>
            <span>{total.toFixed(0)} ₽</span>
          </div>
          {/* Yandex SmartCaptcha */}
          <div className="flex justify-center">
            <YandexCaptcha
              ref={turnstileRef}
              siteKey={SITE_KEY}
              onSuccess={(token) => setCfToken(token)}
              onExpire={() => setCfToken("")}
            />
          </div>

          {error && <p className="mb-3 rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading || !cfToken}
            className="w-full rounded-full bg-gradient-to-r from-orange-500 to-red-500 py-3 font-bold text-white shadow hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Оформляем…" : "Подтвердить заказ"}
          </button>
        </section>
      </form>
    </main>
  );
}
