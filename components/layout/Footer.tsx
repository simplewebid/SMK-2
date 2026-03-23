import Link from "next/link";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, GraduationCap } from "lucide-react";
import { PROGRAMS, SCHOOL_NAME } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Desc */}
          <div className="space-y-6">
            <Link href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center">
                <GraduationCap size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight text-white font-heading">
                  SMK N 2
                </span>
                <span className="text-xs font-medium tracking-widest uppercase text-slate-400">
                  Sarolangun
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Pusat keunggulan pendidikan vokasi di Kabupaten Sarolangun. Mencetak lulusan kompeten, profesional, dan siap kerja atau melanjutkan ke perguruan tinggi.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#E1306C] hover:text-white transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#1877F2] hover:text-white transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white transition-colors duration-300">
                <Youtube size={18} />
              </a>
              {/* Optional TikTok icon by extending lucid react or SVG */}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-heading uppercase tracking-wider text-sm relative inbline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-1 after:bg-primary after:rounded-full">
              Tautan Cepat
            </h4>
            <ul className="space-y-3 mt-6">
              {['Beranda', 'Tentang', 'Fasilitas', 'Galeri', 'PPDB 2026', 'Karir (BKK)'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-primary transition-colors"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Program Keahlian */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-heading uppercase tracking-wider text-sm relative inbline-block after:content-[''] after:-bottom-2 after:left-0 after:absolute after:w-8 after:h-1 after:bg-accent after:rounded-full">
              Program Keahlian
            </h4>
            <ul className="space-y-3 mt-6">
              {PROGRAMS.map((prog, i) => (
                <li key={i}>
                  <a href="#programs" className="text-sm text-slate-400 hover:text-accent transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-accent transition-colors"></span>
                    {prog.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kontak Info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-heading uppercase tracking-wider text-sm relative inbline-block after:content-[''] after:-bottom-2 after:left-0 after:absolute after:w-8 after:h-1 after:bg-emerald-500 after:rounded-full">
              Informasi Kontak
            </h4>
            <ul className="space-y-4 mt-6">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-slate-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400 leading-relaxed">
                  Jl. Lintas Sumatera Km. 5, Sarolangun, Jambi 37481, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-slate-500 shrink-0" />
                <span className="text-sm text-slate-400">
                  (0745) 91234
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-slate-500 shrink-0" />
                <span className="text-sm text-slate-400">
                  info@smkn2sarolangun.sch.id
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-800 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {currentYear} {SCHOOL_NAME}. Hak Cipta Dilindungi.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Made with love in Sarolangun
          </p>
        </div>
      </div>
    </footer>
  );
}
