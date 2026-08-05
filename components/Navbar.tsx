"use client";
import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

const links = [
  { label: "Lava Lamps", href: "#meet-the-groove" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-white/5 bg-[#0B0F14]/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a
          href="#top"
          className="font-display text-lg font-medium tracking-[0.15em] text-orange-400"
        >
          Funktastic Groove
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.7rem] font-normal tracking-[0.2em] uppercase text-[#EDE6D6]/60 transition-colors hover:text-orange-400"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#shop"
            className="rounded-full bg-white/5 px-5 py-2 text-[0.7rem] font-normal tracking-[0.2em] uppercase text-[#EDE6D6] transition-colors hover:bg-white hover:text-black"
          >
            Shop All
          </a>
          <a
            href="#cart"
            aria-label="Cart"
            className="relative text-[#EDE6D6]/60 transition-colors hover:text-orange-400"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-black">
              0
            </span>
          </a>
        </div>

        <button
          className="text-[#EDE6D6] md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-5 border-t border-white/5 bg-[#0B0F14] px-6 py-8 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-normal tracking-[0.2em] uppercase text-[#EDE6D6]/80"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#shop"
            onClick={() => setOpen(false)}
            className="rounded-full bg-white/5 px-5 py-3 text-center text-xs tracking-[0.2em] uppercase"
          >
            Shop All
          </a>
        </div>
      )}
    </header>
  );
}
