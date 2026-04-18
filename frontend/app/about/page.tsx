import Link from "next/link";

const FEATURES = [
  {
    icon: "🦐",
    title: "Только свежее",
    text: "Все морепродукты поступают напрямую от поставщиков. Никакой заморозки — только охлаждённые продукты высшего сорта.",
  },
  {
    icon: "🚚",
    title: "Быстрая доставка",
    text: "Доставляем в любое время суток. Работаем круглосуточно, 7 дней в неделю.",
  },
  {
    icon: "📦",
    title: "Удобная упаковка",
    text: "Каждый заказ упакован так, чтобы сохранить свежесть и вкус до вашего стола.",
  },
  {
    icon: "💳",
    title: "Любой способ оплаты",
    text: "Наличными или картой курьеру. Самовывоз — ул. Новороссийская, 158.",
  },
];

const REVIEWS = [
  {
    author: "Зограб Умршатян",
    date: "9 июня 2025",
    rating: 5,
    text: "Брал Раков, приготовили на месте, раки получились очень вкусные, есть доставка. Есть также креветки, лангустины, крабовые конечности.",
    level: "Эксперт уровня 5",
  },
  {
    author: "Клара Зацепина",
    date: "6 июля 2024",
    rating: 5,
    text: "Спасибо вашему заведению за быструю доставку и очень вкусных раков 🫂 Не ожидала что они такие вкусные! Будем рекомендовать и заказывать ещё.",
    level: "Эксперт уровня 3",
  },
  {
    author: "А. Петров",
    date: "Май 2024",
    rating: 5,
    text: "Отличное место! Заказывал несколько раз — всегда всё свежее и вкусное. Доставка быстрая, курьер вежливый. Рекомендую!",
    level: "Постоянный клиент",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i <= count ? "text-yellow-400" : "text-zinc-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-6">

      {/* Hero */}
      <section className="mb-8 overflow-hidden rounded-3xl bg-white shadow-md px-6 py-8 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-4xl">🦐</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">Раки Геленджик</h1>
            </div>
            <p className="text-zinc-500 text-sm">Доставка морепродуктов · Геленджик</p>
            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Stars count={4} />
                <span className="ml-1 text-sm font-bold text-zinc-800">4.3</span>
              </div>
              <a
                href="https://yandex.com/maps/org/raki_gelendzhik/194408114769/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-400 hover:text-orange-500 transition-colors underline underline-offset-2"
              >
                84 отзыва на Яндекс.Картах
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <a
              href="tel:+79298387572"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 transition"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +7 (929) 838-75-72
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-4 py-1.5 text-sm font-semibold text-green-600">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Работаем круглосуточно
            </span>
          </div>
        </div>

        {/* Address */}
        <div className="mt-5 flex items-center gap-2 rounded-2xl bg-zinc-50 px-4 py-3">
          <svg className="h-5 w-5 flex-shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-sm text-zinc-600">г. Геленджик, ул. Новороссийская, 158</p>
        </div>
      </section>

      {/* Features */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-bold text-zinc-800">Почему выбирают нас</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <span className="text-2xl flex-shrink-0">{f.icon}</span>
              <div>
                <p className="font-semibold text-zinc-900 text-sm">{f.title}</p>
                <p className="mt-0.5 text-xs text-zinc-500 leading-relaxed">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-bold text-zinc-800">Где нас найти</h2>
        <div className="overflow-hidden rounded-3xl shadow-md bg-zinc-100">
          {/* Yandex Maps official widget */}
          <div style={{ position: "relative", overflow: "hidden", paddingTop: 0 }}>
            {/* Hidden SEO links required by Yandex */}
            <a
              href="https://yandex.com/maps/org/raki_gelendzhik/194408114769/?utm_medium=mapframe&utm_source=maps"
              style={{ position: "absolute", top: 0, color: "transparent", fontSize: 0 }}
              tabIndex={-1}
              aria-hidden="true"
            >
              Раки Геленджик
            </a>
            <a
              href="https://yandex.com/maps/10990/gelendgik/category/fish_and_seafood/184108033/?utm_medium=mapframe&utm_source=maps"
              style={{ position: "absolute", top: 0, color: "transparent", fontSize: 0 }}
              tabIndex={-1}
              aria-hidden="true"
            >
              Рыба и морепродукты в Геленджике
            </a>
            <a
              href="https://yandex.com/maps/10990/gelendgik/category/food_and_lunch_delivery/184108273/?utm_medium=mapframe&utm_source=maps"
              style={{ position: "absolute", top: 0, color: "transparent", fontSize: 0 }}
              tabIndex={-1}
              aria-hidden="true"
            >
              Доставка еды и обедов в Геленджике
            </a>
            <iframe
              src="https://yandex.com/map-widget/v1/org/raki_gelendzhik/194408114769/?from=mapframe&ll=38.095184%2C44.566056&z=14"
              width="100%"
              height="420"
              frameBorder="0"
              allowFullScreen
              title="Раки Геленджик на карте"
              className="block w-full"
              style={{ position: "relative", display: "block" }}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-zinc-400 text-center">
          г. Геленджик, ул. Новороссийская, 158 ·{" "}
          <a
            href="https://yandex.com/maps/org/raki_gelendzhik/194408114769/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:underline"
          >
            Открыть на Яндекс.Картах
          </a>
        </p>
      </section>

      {/* Reviews */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-800">Отзывы клиентов</h2>
          <a
            href="https://yandex.com/maps/org/raki_gelendzhik/194408114769/reviews/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-orange-500 hover:text-orange-600 transition-colors"
          >
            Все отзывы →
          </a>
        </div>

        {/* Rating summary */}
        <div className="mb-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="text-center">
            <p className="text-4xl font-extrabold text-zinc-900">4.3</p>
            <Stars count={4} />
            <p className="mt-1 text-xs text-zinc-400">84 отзыва</p>
          </div>
          <div className="flex-1">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="mb-1 flex items-center gap-2">
                <span className="w-3 text-xs text-zinc-400">{star}</span>
                <div className="flex-1 rounded-full bg-zinc-100 h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-yellow-400"
                    style={{ width: star === 5 ? "55%" : star === 4 ? "20%" : star === 3 ? "10%" : star === 2 ? "5%" : "10%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review cards */}
        <div className="space-y-3">
          {REVIEWS.map((r) => (
            <div key={r.author} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                    {r.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{r.author}</p>
                    <p className="text-[11px] text-zinc-400">{r.level}</p>
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <Stars count={r.rating} />
                  <p className="mt-0.5 text-[11px] text-zinc-400">{r.date}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>

        <a
          href="https://yandex.com/maps/org/raki_gelendzhik/194408114769/reviews/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white py-3 text-sm font-semibold text-zinc-600 shadow-sm hover:bg-zinc-50 transition"
        >
          Читать все отзывы на Яндекс.Картах
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center text-white shadow-lg">
        <h2 className="text-xl font-bold">Готовы заказать?</h2>
        <p className="mt-1 text-sm text-white/80">Свежие морепродукты у вашей двери через 30–60 минут</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-bold text-orange-500 hover:bg-orange-50 transition"
        >
          Перейти в каталог
        </Link>
      </section>
    </main>
  );
}
