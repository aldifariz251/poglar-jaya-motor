import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import CurrentYear from "@/components/CurrentYear";
import { SITE_CONFIG } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-11 border-t border-slate-200 bg-slate-900 text-slate-200">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-6 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:gap-7 lg:py-8">
        <div>
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="text-[0.92rem] font-extrabold tracking-tight text-white">
              {SITE_CONFIG.name}
            </span>
          </div>
          <p className="text-[0.8rem] leading-relaxed text-slate-400">
            Bengkel servis motor harian untuk ganti oli, perawatan CVT, rem,
            serta penggantian suku cadang dengan konsultasi langsung dan ramah.
          </p>
        </div>

        <div>
          <div className="mb-2 text-[0.78rem] font-bold uppercase tracking-wider text-white">
            Navigasi
          </div>
          <ul className="flex flex-col gap-0.5 text-[0.8rem] text-slate-300">
            <li>
              <a
                href="#beranda"
                className="inline-flex min-h-9 items-center transition-colors hover:text-white"
              >
                Beranda
              </a>
            </li>
            <li>
              <a
                href="#profil"
                className="inline-flex min-h-9 items-center transition-colors hover:text-white"
              >
                Profil Bengkel
              </a>
            </li>
            <li>
              <a
                href="#lokasi"
                className="inline-flex min-h-9 items-center transition-colors hover:text-white"
              >
                Lokasi &amp; Google Maps
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-2 text-[0.78rem] font-bold uppercase tracking-wider text-white">
            Lokasi &amp; Kontak
          </div>
          <div className="mb-2.5 flex items-start gap-2 text-[0.8rem] leading-relaxed text-slate-300">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
            <span>{SITE_CONFIG.address}</span>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[10px] bg-emerald-600 px-3 py-1.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat WhatsApp
            </a>
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[10px] border border-slate-600 bg-slate-800/85 px-3 py-1.5 text-[0.8rem] font-semibold text-slate-50 transition-colors hover:border-slate-500 hover:bg-slate-700"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Buka di Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-3.5 text-center text-[0.74rem] text-slate-400">
        &copy; <CurrentYear fallbackYear={2026} /> {SITE_CONFIG.name}. Semua hak
        dilindungi.
      </div>
    </footer>
  );
}