"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { Banner, Category, Product } from "@/lib/types";
import { ImageUpload } from "@/components/ImageUpload";

// ─── Modal ────────────────────────────────────────────────────────────────────

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-zinc-900">{title}</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-700 text-xl leading-none">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Field ────────────────────────────────────────────────────────────────────

function Field({
  label, value, onChange, type = "text", placeholder = "", required = false,
}: {
  label: string; value: string | number; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-zinc-500">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition"
      />
    </div>
  );
}

// ─── Tab ──────────────────────────────────────────────────────────────────────

function Tab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-semibold rounded-full transition ${active ? "bg-zinc-900 text-white" : "bg-white text-zinc-600 hover:bg-zinc-100"}`}
    >
      {label}
    </button>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

type ModalType =
  | { kind: "addCat" }
  | { kind: "editCat"; cat: Category }
  | { kind: "addProd" }
  | { kind: "editProd"; prod: Product }
  | { kind: "addBanner" }
  | { kind: "editBanner"; banner: Banner };

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"categories" | "products" | "banners">("products");
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [modal, setModal] = useState<ModalType | null>(null);
  const [pageError, setPageError] = useState("");

  // category fields
  const [catTitle, setCatTitle] = useState("");

  // Auto-generate a latin slug from Russian/any title
  function makeSlug(text: string): string {
    const map: Record<string, string> = {
      а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"zh",з:"z",и:"i",
      й:"j",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",
      у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"sch",ъ:"",ы:"y",
      ь:"",э:"e",ю:"yu",я:"ya"," ":"-",
    };
    const slug = text.toLowerCase().split("").map((c) => map[c] ?? c).join("")
      .replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
    return slug || `cat-${Date.now()}`;
  }

  // product fields
  const [prodTitle, setProdTitle] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodImg, setProdImg] = useState("");
  const [prodWeight, setProdWeight] = useState("1000");
  const [prodPrice, setProdPrice] = useState("1000");
  const [prodCatId, setProdCatId] = useState("");

  // banner fields
  const [bannerImg, setBannerImg] = useState("");
  const [bannerPosition, setBannerPosition] = useState("center center");
  const [bannerActive, setBannerActive] = useState(true);

  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  async function load() {
    try {
      await api("/api/admin/session");
      const [cats, prods, bans] = await Promise.all([
        api<Category[]>("/api/admin/categories"),
        api<Product[]>("/api/admin/products"),
        api<Banner[]>("/api/admin/banners"),
      ]);
      setCategories(cats);
      setProducts(prods);
      setBanners(bans);
      if (cats.length > 0 && !prodCatId) setProdCatId(String(cats[0].id));
    } catch {
      setPageError("auth");
    }
  }

  useEffect(() => { load(); }, []);
  useEffect(() => { if (pageError === "auth") router.push("/admin/login"); }, [pageError, router]);

  function openAdd(kind: ModalType["kind"]) {
    setFormError("");
    if (kind === "addCat") { setCatTitle(""); }
    if (kind === "addProd") {
      setProdTitle(""); setProdDesc(""); setProdImg(""); setProdWeight("1000"); setProdPrice("1000");
      if (categories[0]) setProdCatId(String(categories[0].id));
    }
    if (kind === "addBanner") { setBannerImg(""); setBannerPosition("center center"); setBannerActive(true); }
    setModal({ kind } as ModalType);
  }

  function openEdit(item: Category | Product | Banner) {
    setFormError("");
    if ("slug" in item && !("price" in item)) {
      const c = item as Category;
      setCatTitle(c.title);
      setModal({ kind: "editCat", cat: c });
    } else if ("price" in item) {
      const p = item as Product;
      setProdTitle(p.title); setProdDesc(p.description); setProdImg(p.imageUrl);
      setProdWeight(String(p.weightGram)); setProdPrice(String(Number(p.price)));
      setProdCatId(String(p.categoryId));
      setModal({ kind: "editProd", prod: p });
    } else {
      const b = item as Banner;
      setBannerImg(b.imageUrl); setBannerPosition(b.position ?? "center center"); setBannerActive(b.active);
      setModal({ kind: "editBanner", banner: b });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setFormLoading(true);
    try {
      if (!modal) return;
      if (modal.kind === "addCat") {
        await api("/api/admin/categories", { method: "POST", body: JSON.stringify({ title: catTitle, slug: makeSlug(catTitle) }) });
      } else if (modal.kind === "editCat") {
        await api(`/api/admin/categories/${modal.cat.id}`, { method: "PUT", body: JSON.stringify({ title: catTitle, slug: makeSlug(catTitle) }) });
      } else if (modal.kind === "addProd") {
        if (!prodImg) { setFormError("Загрузите фото товара"); setFormLoading(false); return; }
        await api("/api/admin/products", { method: "POST", body: JSON.stringify({ title: prodTitle, description: prodDesc, imageUrl: prodImg, weightGram: Number(prodWeight), price: Number(prodPrice), categoryId: Number(prodCatId) }) });
      } else if (modal.kind === "editProd") {
        if (!prodImg) { setFormError("Загрузите фото товара"); setFormLoading(false); return; }
        await api(`/api/admin/products/${modal.prod.id}`, { method: "PUT", body: JSON.stringify({ title: prodTitle, description: prodDesc, imageUrl: prodImg, weightGram: Number(prodWeight), price: Number(prodPrice), categoryId: Number(prodCatId) }) });
      } else if (modal.kind === "addBanner") {
        if (!bannerImg) { setFormError("Загрузите фото баннера"); setFormLoading(false); return; }
        await api("/api/admin/banners", { method: "POST", body: JSON.stringify({ imageUrl: bannerImg, position: bannerPosition, active: bannerActive }) });
      } else if (modal.kind === "editBanner") {
        if (!bannerImg) { setFormError("Загрузите фото баннера"); setFormLoading(false); return; }
        await api(`/api/admin/banners/${modal.banner.id}`, { method: "PUT", body: JSON.stringify({ imageUrl: bannerImg, position: bannerPosition, active: bannerActive }) });
      }
      setModal(null);
      load();
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "Ошибка");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(type: "categories" | "products" | "banners", id: number) {
    if (!confirm("Удалить?")) return;
    await api(`/api/admin/${type}/${id}`, { method: "DELETE" });
    load();
  }

  async function handleLogout() {
    await api("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  if (pageError === "auth") return null;

  return (
    <main className="mx-auto max-w-5xl p-3 pb-10 sm:p-4">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 sm:text-2xl">Панель управления</h1>
          <p className="text-xs text-zinc-400 sm:text-sm">Управление контентом сайта</p>
        </div>
        <div className="flex gap-2">
          <a href="/admin/orders" className="rounded-full bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-700 transition sm:px-4 sm:text-sm">
            Заказы
          </a>
          <button onClick={handleLogout} className="rounded-full border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 transition sm:px-4 sm:text-sm">
            Выйти
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        <Tab label="Товары" active={tab === "products"} onClick={() => setTab("products")} />
        <Tab label="Категории" active={tab === "categories"} onClick={() => setTab("categories")} />
        <Tab label="Баннеры" active={tab === "banners"} onClick={() => setTab("banners")} />
      </div>

      {/* Products */}
      {tab === "products" && (
        <section className="rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
            <h2 className="font-semibold text-zinc-800">Товары ({products.length})</h2>
            <button onClick={() => openAdd("addProd")} className="rounded-full bg-orange-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-orange-600 transition">
              + Добавить
            </button>
          </div>
          <div className="divide-y divide-zinc-100">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-3 px-3 py-3 sm:px-5">
                {p.imageUrl
                  ? <img src={p.imageUrl} alt={p.title} className="h-10 w-10 rounded-lg object-cover flex-shrink-0 sm:h-12 sm:w-12 sm:rounded-xl" />
                  : <div className="h-10 w-10 rounded-lg bg-zinc-100 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-zinc-900 truncate sm:text-base">{p.title}</p>
                  <p className="text-xs text-zinc-400">{Number(p.price)} ₽ · {p.weightGram} г</p>
                </div>
                <div className="flex gap-1.5 flex-shrink-0 sm:gap-2">
                  <button onClick={() => openEdit(p)} className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition sm:px-3">✏️</button>
                  <button onClick={() => handleDelete("products", p.id)} className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-100 transition sm:px-3">🗑</button>
                </div>
              </div>
            ))}
            {products.length === 0 && <p className="px-5 py-8 text-center text-zinc-400">Нет товаров</p>}
          </div>
        </section>
      )}

      {/* Categories */}
      {tab === "categories" && (
        <section className="rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
            <h2 className="font-semibold text-zinc-800">Категории ({categories.length})</h2>
            <button onClick={() => openAdd("addCat")} className="rounded-full bg-orange-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-orange-600 transition">
              + Добавить
            </button>
          </div>
          <div className="divide-y divide-zinc-100">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-3 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-900 truncate sm:text-base">{c.title}</p>
                  <p className="text-xs text-zinc-400">slug: {c.slug}</p>
                </div>
                <div className="flex gap-1.5 flex-shrink-0 sm:gap-2">
                  <button onClick={() => openEdit(c)} className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition sm:px-3">✏️</button>
                  <button onClick={() => handleDelete("categories", c.id)} className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-100 transition sm:px-3">🗑</button>
                </div>
              </div>
            ))}
            {categories.length === 0 && <p className="px-5 py-8 text-center text-zinc-400">Нет категорий</p>}
          </div>
        </section>
      )}

      {/* Banners */}
      {tab === "banners" && (
        <section className="rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
            <h2 className="font-semibold text-zinc-800">Баннеры ({banners.length})</h2>
            <button onClick={() => openAdd("addBanner")} className="rounded-full bg-orange-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-orange-600 transition">
              + Добавить
            </button>
          </div>
          <div className="divide-y divide-zinc-100">
            {banners.map((b) => (
              <div key={b.id} className="flex items-center gap-3 px-3 py-3 sm:px-5">
                <img src={b.imageUrl} alt="баннер" className="h-10 w-16 rounded-lg object-cover flex-shrink-0 sm:h-14 sm:w-24 sm:rounded-xl" />
                <div className="flex-1 min-w-0">
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${b.active ? "bg-green-100 text-green-600" : "bg-zinc-100 text-zinc-500"}`}>
                    {b.active ? "Активен" : "Скрыт"}
                  </span>
                </div>
                <div className="flex gap-1.5 flex-shrink-0 sm:gap-2">
                  <button onClick={() => openEdit(b)} className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition sm:px-3">✏️</button>
                  <button onClick={() => handleDelete("banners", b.id)} className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-100 transition sm:px-3">🗑</button>
                </div>
              </div>
            ))}
            {banners.length === 0 && <p className="px-5 py-8 text-center text-zinc-400">Нет баннеров</p>}
          </div>
        </section>
      )}

      {/* Modals */}
      {modal && (
        <Modal
          title={
            modal.kind === "addCat" ? "Новая категория" :
            modal.kind === "editCat" ? "Изменить категорию" :
            modal.kind === "addProd" ? "Новый товар" :
            modal.kind === "editProd" ? "Изменить товар" :
            modal.kind === "addBanner" ? "Новый баннер" : "Изменить баннер"
          }
          onClose={() => setModal(null)}
        >
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Category form */}
            {(modal.kind === "addCat" || modal.kind === "editCat") && (
              <>
                <Field label="Название" value={catTitle} onChange={setCatTitle} required placeholder="Креветки" />
              </>
            )}

            {/* Product form */}
            {(modal.kind === "addProd" || modal.kind === "editProd") && (
              <>
                <Field label="Название" value={prodTitle} onChange={setProdTitle} required placeholder="Креветки тигровые" />
                <Field label="Описание" value={prodDesc} onChange={setProdDesc} required placeholder="Охлажденные, крупные…" />
                <ImageUpload
                  label="Фото товара"
                  hint="Рекомендуемый размер: 800×800 px, JPG/PNG/WebP, до 8 МБ"
                  value={prodImg}
                  onChange={setProdImg}
                  aspectClass="h-40"
                />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Вес (г)" value={prodWeight} onChange={setProdWeight} type="number" required />
                  <Field label="Цена (₽)" value={prodPrice} onChange={setProdPrice} type="number" required />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-500">Категория</label>
                  <select
                    value={prodCatId}
                    onChange={(e) => setProdCatId(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
                  >
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
              </>
            )}

            {/* Banner form */}
            {(modal.kind === "addBanner" || modal.kind === "editBanner") && (
              <>
                <ImageUpload
                  label="Фото баннера"
                  hint="Рекомендуемый размер: 1440×480 px (3:1), JPG/PNG/WebP, до 8 МБ"
                  value={bannerImg}
                  onChange={setBannerImg}
                  aspectClass="h-36"
                />

                {/* Position picker */}
                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-500">
                    Область отображения (фокус изображения)
                  </label>
                  <div className="flex gap-3 items-start">
                    {/* 3×3 grid */}
                    <div className="grid grid-cols-3 gap-1 shrink-0">
                      {([
                        ["top left","↖"],["top center","↑"],["top right","↗"],
                        ["center left","←"],["center center","·"],["center right","→"],
                        ["bottom left","↙"],["bottom center","↓"],["bottom right","↘"],
                      ] as [string, string][]).map(([pos, icon]) => (
                        <button
                          key={pos}
                          type="button"
                          title={pos}
                          onClick={() => setBannerPosition(pos)}
                          className={`w-9 h-9 flex items-center justify-center rounded-lg border-2 text-base font-bold transition-all ${
                            bannerPosition === pos
                              ? "border-orange-500 bg-orange-50 text-orange-600"
                              : "border-zinc-200 bg-white text-zinc-400 hover:border-zinc-300 hover:text-zinc-600"
                          }`}
                        >
                          {icon}
                        </button>
                      ))}
                    </div>

                    {/* Live preview */}
                    {bannerImg && (
                      <div className="flex-1 min-w-0 rounded-xl overflow-hidden border border-zinc-200 h-[108px]">
                        <img
                          src={bannerImg}
                          alt="preview"
                          className="w-full h-full object-cover"
                          style={{ objectPosition: bannerPosition }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bannerActive}
                    onChange={(e) => setBannerActive(e.target.checked)}
                    className="rounded"
                  />
                  Активен (показывать на сайте)
                </label>
              </>
            )}

            {formError && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{formError}</p>}
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                disabled={formLoading}
                className="flex-1 rounded-full bg-zinc-900 py-2.5 text-sm font-semibold text-white hover:bg-zinc-700 transition disabled:opacity-50"
              >
                {formLoading ? "Сохранение…" : "Сохранить"}
              </button>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-600 hover:bg-zinc-50 transition"
              >
                Отмена
              </button>
            </div>
          </form>
        </Modal>
      )}
    </main>
  );
}
