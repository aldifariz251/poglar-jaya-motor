import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";

export default function LocationSection() {
  return (
    <section
      id="lokasi"
      className="overflow-x-clip bg-white pt-[20px] pb-[14px] md:pt-[28px] md:pb-[20px]"
    >
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] lg:grid-cols-[5fr_7fr]">
          <ScrollReveal
            direction="left"
            distance={32}
            className="flex min-w-0 flex-col justify-between gap-[18px] p-4 sm:px-[28px] sm:py-[24px]"
          >
            <div>
              <span className="mb-2.5 inline-block rounded-full bg-[#fff7ed] px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.06em] text-[#ea580c]">
                KUNJUNGI BENGKEL KAMI
              </span>
              <h2 className="mb-2.5 text-[1.35rem] font-extrabold leading-[1.22] tracking-[-0.02em] text-[#0f172a]">
                Lokasi &amp; Kontak Langsung
              </h2>

              <div className="flex items-start gap-2.5 rounded-[10px] border-l-[3px] border-l-[#ea580c] bg-[#f8fafc] px-[14px] py-3">
                <MapPin className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ea580c]" />
                <div>
                  <div className="mb-0.5 text-[0.82rem] font-bold text-[#0f172a]">
                    {SITE_CONFIG.name}
                  </div>
                  <div className="text-[0.78rem] leading-[1.5] text-[#64748b]">
                    {SITE_CONFIG.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-[7px] rounded-[10px] bg-[#059669] px-[14px] py-[9px] text-[0.84rem] font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-px hover:bg-[#047857]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat WhatsApp
              </a>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-[7px] rounded-[10px] border border-[#cbd5e1] bg-white px-[14px] py-[9px] text-[0.84rem] font-semibold text-[#1e293b] transition-colors hover:border-[#94a3b8] hover:bg-[#f8fafc]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Buka di Google Maps
              </a>
            </div>
          </ScrollReveal>

          <div className="relative h-[300px] w-full border-t border-[#e2e8f0] bg-[#f1f5f9] lg:h-full lg:min-h-[320px] lg:border-l lg:border-t-0">
            <iframe
              title="Peta Lokasi Poglar Jaya Motor"
              src={SITE_CONFIG.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-full min-h-[300px] w-full border-0 lg:min-h-[320px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}