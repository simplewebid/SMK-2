import { 
  Monitor, 
  Code, 
  Calculator, 
  FileText, 
  Wrench,
  Book,
  Beaker,
  Dumbbell,
  LibrarySquare,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock
} from "lucide-react";
import { 
  NavItem, 
  StatItem, 
  ProgramItem, 
  FacilityItem, 
  AchievementItem, 
  GalleryItem, 
  TestimonialItem,
  ContactInfoItem
} from "./types";

export const SCHOOL_NAME = "SMK Negeri 2 Sarolangun";
export const TAGLINE = "Pusat Keunggulan Pendidikan Vokasi Terdepan";
export const HERO_HEADLINE = "Wujudkan Masa Depan Gemilang Bersama Kami";
export const VISION = "Menjadikan lembaga pendidikan kejuruan yang menghasilkan lulusan mandiri, profesional, dan berakhlak mulia serta unggul di era global.";
export const MISSION = "Membekali peserta didik dengan kompetensi keahlian standar industri, menguatkan karakter profil pelajar Pancasila, dan mengembangkan jiwa wirausaha yang tangguh.";

export const NAV_LINKS: NavItem[] = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Program", href: "#programs" },
  { label: "Fasilitas", href: "#facilities" },
  { label: "Galeri", href: "#gallery" },
  { label: "Kontak", href: "#contact" },
];

export const HERO_STATS: StatItem[] = [
  { label: "Siswa Aktif", value: "1,200", suffix: "+" },
  { label: "Program Keahlian", value: "5" },
  { label: "Tahun Pengalaman", value: "25", suffix: "+" },
  { label: "Tingkat Kelulusan", value: "98", suffix: "%" },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "tkj",
    title: "Teknik Komputer & Jaringan",
    description: "Mempelajari perakitan, jaringan lokal/luas, administrasi server, dan keamanan siber.",
    icon: Monitor,
    colorClass: "from-blue-500 to-cyan-500",
  },
  {
    id: "mm",
    title: "Multimedia",
    description: "Fokus pada desain grafis, animasi 2D/3D, videografi, dan pembuatan media interaktif.",
    icon: Code,
    colorClass: "from-purple-500 to-pink-500",
  },
  {
    id: "ak",
    title: "Akuntansi",
    description: "Membentuk tenaga profesional di bidang administrasi keuangan dan perpajakan dasar.",
    icon: Calculator,
    colorClass: "from-emerald-500 to-teal-500",
  },
  {
    id: "ap",
    title: "Administrasi Perkantoran",
    description: "Pengelolaan administrasi bisnis, kearsipan modern, dan public relations.",
    icon: FileText,
    colorClass: "from-amber-500 to-orange-500",
  },
  {
    id: "tkr",
    title: "Teknik Kendaraan Ringan",
    description: "Mempelajari mesin otomotif roda empat, kelistrikan kendaraan, dan sasis.",
    icon: Wrench,
    colorClass: "from-red-500 to-rose-500",
  }
];

export const FACILITIES: FacilityItem[] = [
  {
    title: "Perpustakaan Digital",
    description: "Koleksi buku fisik dan e-book lengkap, ruang baca nyaman dan ber-AC.",
    icon: Book,
    image: "facility-library"
  },
  {
    title: "Lab Komputer Terpadu",
    description: "iMac & PC spesifikasi tinggi dengan koneksi internet fiber optik yang super cepat.",
    icon: Monitor,
    image: "facility-computer-lab"
  },
  {
    title: "Lab Sains Terpadu",
    description: "Peralatan praktikum standar industri untuk mendukung observasi empiris.",
    icon: Beaker,
    image: "facility-science-lab"
  },
  {
    title: "Lapangan Olahraga",
    description: "Fasilitas olahraga outdoor standar kompetisi (basket, voli, futsal).",
    icon: Dumbbell,
    image: "facility-sports"
  },
  {
    title: "Musholla Al-Ikhlas",
    description: "Area ibadah strategis dan suci untuk membentuk spiritualitas seluruh warga sekolah.",
    icon: LibrarySquare,
    image: "facility-musholla"
  },
  {
    title: "Aula Serbaguna",
    description: "Gedung pertemuan representatif dengan panggung besar untuk event seni dan wisuda.",
    icon: Users,
    image: "facility-hall"
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { title: "LKS Web Technologies", category: "Akademik", level: "Nasional", year: "2024" },
  { title: "Medali Emas O2SN Pencak Silat", category: "Olahraga", level: "Nasional", year: "2024" },
  { title: "Juara 1 Lomba Tari Kreasi Nusantara", category: "Ekstrakurikuler", level: "Provinsi", year: "2023" },
  { title: "Juara Umum Futsal Antar Pelajar", category: "Olahraga", level: "Kabupaten", year: "2025" },
  { title: "Olimpiade Sains (Matematika)", category: "Akademik", level: "Provinsi", year: "2023" },
  { title: "Penghargaan Sekolah Adiwiyata Mandiri", category: "Lainnya", level: "Nasional", year: "2022" },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  { src: "gallery-1", alt: "KBM Interaktif", category: "Akademik", spanClass: "md:col-span-2 md:row-span-2" },
  { src: "gallery-2", alt: "Lab Komputer TKJ", category: "Akademik" },
  { src: "gallery-3", alt: "Lomba Cerdas Cermat", category: "Ekstrakurikuler" },
  { src: "gallery-4", alt: "Penyerahan Medali Olahraga", category: "Olahraga" },
  { src: "gallery-5", alt: "Wisuda Angkatan 2023", category: "Lainnya" },
  { src: "gallery-6", alt: "Tugas Kelompok Siswa", category: "Akademik" },
  { src: "gallery-7", alt: "Pramuka SMK Ceria", category: "Ekstrakurikuler" },
  { src: "gallery-8", alt: "Latihan Lari Pagi", category: "Olahraga" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Rudi Hartono",
    role: "Alumni TKJ - System Engineer",
    content: "SMK N 2 Sarolangun memberikan dasar networking yang luar biasa. Saya lulus langsung siap kerja, dan materi yang diajarkan sangat linear dengan kebutuhan industri saat ini.",
    image: "avatar-rh"
  },
  {
    name: "Siti Aminah",
    role: "Orang Tua Siswa (Akuntansi)",
    content: "Fasilitas lengkap dan guru yang membimbing dengan sabar sangat membantu anak saya fokus. SPP juga terjangkau namun mutunya sangat internasional.",
    image: "avatar-sa"
  },
  {
    name: "Fajar Nugraha",
    role: "Siswa Kelas XII Multimedia",
    content: "Ekskul desain grafis di sini sangat asik. Saya bahkan sudah dapat memenangkan beberapa freelance project animasi 2D berkat keahlian yang diajarkan oleh pembina ekskul.",
    image: "avatar-fn"
  },
  {
    name: "Dewi Lestari",
    role: "Alumni Administrasi Perkantoran",
    content: "Soft skill dan public speaking yang diajarkan di sekolah sangat berguna menunjang karir saya sebagai sekretaris di bank BUMN terkemuka.",
    image: "avatar-dl"
  },
  {
    name: "H. Sudirman",
    role: "Kepala HRD PT Bina Karya",
    content: "Lulusan SMK N 2 Sarolangun selalu menjadi prioritas kami. Mereka tahan banting, menguasai teknis dengan baik, dan etika kerjanya patut diacungi jempol.",
    image: "avatar-hs"
  }
];

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    icon: MapPin,
    title: "Alamat Kami",
    details: ["Jl. Lintas Sumatera Km. 5", "Sarolangun, Jambi 37481, Indonesia"]
  },
  {
    icon: Phone,
    title: "Telepon / WA",
    details: ["(0745) 91234 (Hunting)", "+62 812-3456-7890 (WA Admin)"]
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@smkn2sarolangun.sch.id", "ppdb@smkn2sarolangun.sch.id"]
  },
  {
    icon: Clock,
    title: "Jam Kerja",
    details: ["Senin - Jumat: 07:00 - 15:30 WIB", "Sabtu & Minggu: Tutup (Layanan Online Aktif)"]
  }
];
