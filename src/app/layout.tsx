import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Poglar Jaya Motor | Service & Sparepart Terpercaya",
  description:
    "Bengkel motor harian di Kedaung Kali Angke, Cengkareng untuk ganti oli, servis CVT matic, kampas rem, dan tune up ringan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="overflow-x-hidden bg-white font-sans text-[16px] leading-[1.6] text-[#0f172a] antialiased">
        {children}
      </body>
    </html>
  );
}