"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const CONTACTS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "#", // TODO: https://wa.me/79298387572
    icon: "/whatsapp.svg",
    bg: "#25D366",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "#", // TODO: https://t.me/username
    icon: "/telegram.svg",
    bg: "#229ED9",
  },
  {
    id: "max",
    label: "MAX",
    href: "#", // TODO: MAX link
    icon: "/max.svg",
    bg: "linear-gradient(135deg, #22d3ee, #9333ea)",
  },
];

// Fan: left, diagonal up-left, up
const OPEN_POS = [
  { x: -72, y: 0 },
  { x: -51, y: -51 },
  { x: 0,   y: -72 },
];

export function ContactButton() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  return (
    <div
      ref={ref}
      className="fixed bottom-6 right-4 z-50"
      style={{ width: 56, height: 56 }}
    >
      {/* Social buttons — fan out from toggle button */}
      {CONTACTS.map((c, i) => (
        <a
          key={c.id}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          title={c.label}
          aria-label={c.label}
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: c.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
            transform: open
              ? `translate(${OPEN_POS[i].x}px, ${OPEN_POS[i].y}px) scale(1)`
              : "translate(0,0) scale(0.4)",
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
            transition: `transform 0.35s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.06}s,
                         opacity 0.2s ease ${i * 0.06}s`,
          }}
        >
          <Image src={c.icon} alt={c.label} width={26} height={26} />
        </a>
      ))}

      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Закрыть" : "Связаться с нами"}
        style={{ position: "absolute", bottom: 0, right: 0 }}
        className={`flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-all duration-300 ${
          open
            ? "bg-zinc-700 rotate-45"
            : "bg-gradient-to-br from-orange-500 to-red-500 hover:scale-110 hover:shadow-orange-300"
        }`}
      >
        {open ? (
          <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>
    </div>
  );
}
