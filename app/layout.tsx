import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "SMK N 2 Sarolangun | Vokasi Unggul",
  description: "SMK Negeri 2 Sarolangun: Pusat pendidikan vokasi terbaik dengan fasilitas modern dan pengajar profesional.",
  keywords: ["SMK", "Sarolangun", "Vokasi", "Pendidikan"],
  openGraph: {
    title: "SMK N 2 Sarolangun | Vokasi Unggul",
    description: "Pendidikan Vokasi Terdepan di Sarolangun",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} font-sans min-h-screen bg-white text-slate-800 antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
