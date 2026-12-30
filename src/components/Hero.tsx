import { MapPin, MessageCircle } from "lucide-react";
import ReviewSlider from "@/components/ReviewSlider";
import ScrollReveal from "@/components/ScrollReveal";
import { reviewsData } from "@/data/reviews";
import { SITE_CONFIG } from "@/data/site";
import type { ReviewsPayload } from "@/types/review";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 py-9 text-white md:py-12">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-7">
        <ScrollReveal direction="left" distance={34} delay={0.04}>
          <div>
            <h1 className="mb-3.5 max-w-[660px] text-[clamp(1.65rem,2.8vw,2.5rem)] font-extrabold leading-[1.15] tracking-tight">
              Servis Motor Cepat &amp; Jujur di {SITE_CONFIG.name}
            </h1>
            <p className="mb-5 max-w-[620px] text-[clamp(0.92rem,1.2vw,1.02rem)] leading-relaxed text-slate-300">
              Bengkel motor harian untuk kebutuhan ganti oli, servis CVT matic,
              kampas rem, dan tune up ringan. Konsultasikan keluhan motor Anda
              lewat WhatsApp atau langsung arahkan rute menuju bengkel via Google
              Maps.
            </p>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] bg-emerald-600 px-4.5 py-2 text-[0.88rem] font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Chat WhatsApp
              </a>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] border border-orange-400/55 bg-slate-900/75 px-4.5 py-2 text-[0.88rem] font-semibold text-slate-50 transition-colors hover:border-orange-600 hover:bg-orange-600/20"
              >
                <MapPin className="h-4 w-4 text-orange-300" />
                Buka di Google Maps
              </a>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="down" distance={30} delay={0.1}>
          <ReviewSlider data={reviewsData} />
        </ScrollReveal>
      </div>
    </section>
  );
}