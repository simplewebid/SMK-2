import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
  description?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  colorClass: string;
}

export interface FacilityItem {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface AchievementItem {
  title: string;
  category: "Akademik" | "Olahraga" | "Ekstrakurikuler" | "Lainnya";
  level: "Nasional" | "Provinsi" | "Kabupaten" | "Sekolah";
  year: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  category: "Semua" | "Akademik" | "Olahraga" | "Ekstrakurikuler" | "Lainnya";
  spanClass?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface ContactInfoItem {
  icon: LucideIcon;
  title: string;
  details: string[];
}
