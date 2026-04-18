"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { YandexCaptcha } from "@/components/YandexCaptcha";
import { api } from "@/lib/api";

const SITE_KEY = process.env.NEXT_PUBLIC_YANDEX_CAPTCHA_KEY ?? "dev";

export default function AdminLoginPage() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cfToken, setCfToken] = useState("");
  const turnstileRef = useRef<{ reset: () => void } | null>(null);
  const router = useRouter();

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ login, password, cfToken }),
      });
      router.push("/admin");
    } catch {
      setError("Неверный логин или пароль");
      turnstileRef.current?.reset();
      setCfToken("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4 bg-zinc-100">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="text-4xl mb-2">🔐</div>
          <h1 className="text-2xl font-bold text-zinc-900">Вход</h1>
          <p className="text-sm text-zinc-500 mt-1">Панель администратора</p>
        </div>
        <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 shadow-md space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Логин</label>
            <input
              required
              autoComplete="username"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Пароль</label>
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition"
            />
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

          {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading || !cfToken}
            className="w-full rounded-full bg-zinc-900 py-3 font-semibold text-white hover:bg-zinc-700 transition disabled:opacity-50"
          >
            {loading ? "Входим…" : "Войти"}
          </button>
        </form>
      </div>
    </main>
  );
}
