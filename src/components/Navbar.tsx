"use client";

import { useState } from "react";
import { MapPin, Menu, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      id="beranda"
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-[0_4px_16px_rgba(15,23,42,0.08)] backdrop-blur-sm"
    >
      <div className="mx-auto flex min-h-16 max-w-[1080px] items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <a
          href="#beranda"
          onClick={handleScrollTop}
          className="flex min-w-0 shrink items-center gap-2.5"
        >
          <span className="truncate text-[0.92rem] font-extrabold tracking-tight text-slate-900 sm:text-[0.98rem]">
            {SITE_CONFIG.name}
          </span>
        </a>

        <nav className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href="#profil"
            className="rounded-lg px-2.5 py-1.5 text-[0.82rem] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            Profil
          </a>
          <a
            href="#lokasi"
            className="rounded-lg px-2.5 py-1.5 text-[0.82rem] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            Lokasi &amp; Peta
          </a>
          <a
            href={SITE_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-slate-300 bg-white px-3.5 py-2 text-[0.82rem] font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            <MapPin className="h-3.5 w-3.5 text-orange-600" />
            Google Maps
          </a>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[10px] bg-emerald-600 px-3.5 py-2 text-[0.82rem] font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Buka menu navigasi"
          aria-expanded={isOpen}
          aria-controls="mobileMenu"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900 md:hidden"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobileMenu"
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 md:hidden sm:px-6"
        >
          <div className="mx-auto flex max-w-[1080px] flex-col gap-2">
            <a
              href="#profil"
              onClick={closeMenu}
              className="border-b border-slate-100 px-1 py-2 text-[0.88rem] font-semibold text-slate-700"
            >
              Profil
            </a>
            <a
              href="#lokasi"
              onClick={closeMenu}
              className="border-b border-slate-100 px-1 py-2 text-[0.88rem] font-semibold text-slate-700"
            >
              Lokasi &amp; Peta
            </a>
            <div className="flex flex-col gap-2 pt-1.5">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] border border-slate-300 bg-white px-4 text-[0.85rem] font-semibold text-slate-800"
              >
                Google Maps
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-emerald-600 px-4 text-[0.85rem] font-semibold text-white"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}