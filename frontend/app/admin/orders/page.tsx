"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Order } from "@/lib/types";

const DELIVERY_LABEL: Record<string, string> = { DELIVERY: "Доставка", PICKUP: "Самовывоз" };
const PAYMENT_LABEL: Record<string, string> = { CASH: "Наличными", CARD: "Картой" };

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    api("/api/admin/session")
      .then(() => api<Order[]>("/api/admin/orders"))
      .then(setOrders)
      .catch(() => router.push("/admin/login"))
      .finally(() => setLoading(false));
  }, [router]);

  function fmt(date: string) {
    return new Date(date).toLocaleString("ru-RU", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  }

  return (
    <main className="mx-auto max-w-5xl p-3 pb-10 sm:p-4">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Link href="/admin" className="text-zinc-400 hover:text-zinc-600 transition-colors text-sm">← Панель</Link>
        <h1 className="text-xl font-bold text-zinc-900 sm:text-2xl">Заказы</h1>
        <span className="ml-auto rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600">{orders.length} всего</span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-zinc-200 animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <div className="text-5xl mb-3">📦</div>
          <p className="text-zinc-500">Заказов пока нет</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl bg-white shadow-sm overflow-hidden">
              {/* Row */}
              <button
                className="w-full px-3 py-3 text-left hover:bg-zinc-50 transition sm:px-5 sm:py-4"
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-zinc-900 flex-shrink-0">#{order.id}</span>
                    <span className="text-sm text-zinc-600 truncate">{order.customerName}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="font-bold text-zinc-900">{Number(order.total).toFixed(0)} ₽</span>
                    <span className="text-zinc-400 text-xs">{expanded === order.id ? "▲" : "▼"}</span>
                  </div>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-zinc-400">{order.phone}</span>
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600">
                    {DELIVERY_LABEL[order.deliveryType]}
                  </span>
                  {order.paymentType && (
                    <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-600">
                      {PAYMENT_LABEL[order.paymentType]}
                    </span>
                  )}
                  <span className="text-[11px] text-zinc-400 ml-auto">{fmt(order.createdAt)}</span>
                </div>
              </button>

              {/* Expanded detail */}
              {expanded === order.id && (
                <div className="border-t border-zinc-100 px-5 pb-4 pt-3 bg-zinc-50">
                  {order.address && (
                    <p className="mb-2 text-sm text-zinc-600">
                      <span className="font-medium">Адрес:</span> {order.address}
                    </p>
                  )}
                  <p className="mb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wide">Состав заказа</p>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 shadow-sm">
                        {item.product?.imageUrl && (
                          <img src={item.product.imageUrl} alt={item.product.title} className="h-10 w-10 rounded-lg object-cover flex-shrink-0" />
                        )}
                        <span className="flex-1 text-sm font-medium text-zinc-800">{item.product?.title ?? `#${item.productId}`}</span>
                        <span className="text-sm text-zinc-500">× {item.quantity}</span>
                        <span className="text-sm font-semibold text-zinc-900">
                          {(Number(item.price) * item.quantity).toFixed(0)} ₽
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
