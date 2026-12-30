import HighlightCards, { type HighlightItem } from "@/components/HighlightCards";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";

const HIGHLIGHTS: HighlightItem[] = [
  {
    title: "1. Servis Rutin & Tune Up",
    desc: "Pengecekan busi, filter udara, setelan langsam, rantai, serta tekanan ban motor harian.",
  },
  {
    title: "2. Ganti Oli & Perawatan CVT",
    desc: "Penggantian oli mesin dan gardan serta pembersihan dan pengecekan komponen CVT matic.",
  },
  {
    title: "3. Rem & Suku Cadang Harian",
    desc: "Penggantian kampas rem depan/belakang, ban, aki, serta cek kelistrikan dan pengapian.",
  },
];

const GALLERY = [
  {
    src: "/images/hero-bengkel.jpeg",
    alt: "Tampak depan dan area bengkel Poglar Jaya Motor",
    caption: "Area Bengkel Poglar Jaya Motor Tampak Depan",
  },
  {
    src: "/images/tentang-bengkel.jpeg",
    alt: "Proses perawatan dan servis motor harian",
    caption: "Area Dalam Bengkel Poglar Jaya Motor",
  },
];

export default function AboutSection() {
  return (
    <section
      id="profil"
      className="overflow-x-clip bg-white pt-[32px] pb-[12px] md:pt-[40px] md:pb-[14px]"
    >
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          <ScrollReveal direction="up" distance={28}>
            <div>
              <span className="mb-2.5 inline-block rounded-full bg-[#fff7ed] px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.06em] text-[#ea580c]">
                TENTANG KAMI
              </span>
              <h2 className="mb-2.5 text-[clamp(1.45rem,2.3vw,1.85rem)] font-extrabold leading-[1.22] tracking-[-0.02em] text-[#0f172a]">
                {SITE_CONFIG.name}
              </h2>
              <p className="text-[0.88rem] leading-[1.65] text-[#64748b]">
                Kami berfokus pada perawatan motor harian yang praktis, jujur, dan
                mudah dijangkau untuk kebutuhan tune up, ganti oli, servis CVT,
                serta suku cadang.
              </p>
              <p className="mt-2.5 text-[0.88rem] leading-[1.65] text-[#64748b]">
                Anda dapat langsung datang ke lokasi atau chat WhatsApp terlebih
                dahulu untuk memastikan kondisi bengkel dan antrean sebelum
                berangkat.
              </p>
            </div>
          </ScrollReveal>

          <HighlightCards items={HIGHLIGHTS} />
        </div>

        <ScrollReveal direction="auto-vertical" distance={30} delay={0.05}>
          <div
            aria-label="Galeri Bengkel"
            className="mt-6 rounded-[16px] border border-[#e2e8f0] bg-[#f8fafc] p-[18px] shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
          >
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[0.92rem] font-bold text-[#0f172a]">
                Potret Bengkel
              </h3>
              <span className="text-[0.76rem] text-[#64748b]">
                Suasana &amp; area servis {SITE_CONFIG.name}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-[14px]">
              {GALLERY.map((photo) => (
                <figure
                  key={photo.src}
                  className="group min-w-0 overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#e2e8f0]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="block h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="border-t border-[#f1f5f9] px-3 py-[9px] text-[0.76rem] font-semibold text-[#334155]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}