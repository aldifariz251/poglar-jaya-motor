const WHATSAPP_NUMBER = "6281908165354";
const WHATSAPP_MESSAGE =
  "Halo Poglar Jaya Motor, saya mau konsultasi servis motor.";

export const SITE_CONFIG = {
  name: "Poglar Jaya Motor",
  tagline: "Service & Sparepart Terpercaya",
  address:
    "Jl. Pesing Poglar, RT. 001/001 No. 29, Kedaung Kali Angke, Kecamatan Cengkareng, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta, 11710",
  mapsUrl: "https://maps.app.goo.gl/ShShc6GmDkJcvqPY7",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=POGLAR%20JAYA%20MOTOR,%20Kedaung%20Kali%20Angke,%20Cengkareng,%20Jakarta%20Barat&t=&z=15&ie=UTF8&output=embed",
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`,
  maxReviews: 5,
  minRating: 3,
} as const;