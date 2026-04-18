import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200/80 bg-white/75 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <p className="text-lg font-bold text-zinc-900">🦐 РЫБНОЕ ЦАРСТВО</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              Свежие морепродукты с доставкой прямо до вашей двери
            </p>
          </div>

          {/* Sitemap */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Разделы
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                  Каталог
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                  О нас
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                  Корзина
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                  Оформить заказ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Контакты
            </p>
            <p className="text-sm font-semibold text-zinc-800">Круглосуточно</p>
            <a href="tel:+79298387572" className="mt-1 block text-sm text-orange-500 hover:text-orange-600 transition-colors">
              +7 (929) 838-75-72
            </a>
            <p className="mt-2 text-xs text-zinc-400">г. Геленджик,</p>
            <p className="text-xs text-zinc-400">ул. Новороссийская, 158</p>
            <div className="mt-3 flex items-center gap-2">
              <a href="#" target="_blank" rel="noopener noreferrer" title="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] hover:scale-110 transition-transform shadow-sm">
                <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" title="Telegram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#229ED9] hover:scale-110 transition-transform shadow-sm">
                <Image src="/telegram.svg" alt="Telegram" width={20} height={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" title="MAX"
                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full hover:scale-110 transition-transform shadow-sm">
                <Image src="/max.svg" alt="MAX" width={36} height={36} className="rounded-full" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 sm:flex-row">
          <p className="text-xs text-zinc-400">© {new Date().getFullYear()} Рыбное Царство. Все права защищены.</p>

          <a
            href="https://t.me/+AQGkcByVz8NkMjE6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs"
            title="Заказать сайт"
          >
            <svg className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.26 13.947l-2.94-.924c-.64-.203-.653-.64.135-.954l11.57-4.461c.537-.194 1.006.131.869.613z" />
            </svg>
            <span className="rainbow-text font-semibold">Разработано WebTera</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
