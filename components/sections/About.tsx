"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Lightbulb, Award, Star, BookOpen, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { VISION, MISSION, SCHOOL_NAME } from "@/lib/constants";

export default function About() {
  const [activeTab, setActiveTab] = useState<"vision" | "mission">("vision");

  const badges = [
    { icon: Award, label: "Akreditasi A" },
    { icon: Star, label: "Sekolah Rujukan" },
    { icon: BookOpen, label: "Kurikulum Merdeka" },
    { icon: Users, label: "Bursa Kerja Khusus" },
  ];

  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Side (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <SectionHeading 
              title={`Tentang ${SCHOOL_NAME}`} 
              subtitle="Pusat keunggulan pendidikan vokasi yang mempersiapkan generasi emas dengan kompetensi bertaraf internasional."
              align="left"
            />
            
            <p className="text-slate-600 mb-8 text-lg leading-relaxed">
              Kami berdedikasi untuk menciptakan lingkungan belajar yang inovatif, adaktif terhadap perkembangan teknologi, dan erat bekerja sama dengan Dunia Usaha dan Dunia Industri (DUDI) untuk menjamin daya serap lulusan.
            </p>

            {/* Vision / Mission Tabs */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-2 mb-10 shadow-sm">
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={() => setActiveTab("vision")}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "vision" ? "bg-white text-primary shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                  }`}
                >
                  <Target size={20} /> Visi
                </button>
                <button 
                  onClick={() => setActiveTab("mission")}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "mission" ? "bg-white text-secondary shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                  }`}
                >
                  <Lightbulb size={20} /> Misi
                </button>
              </div>

              <div className="px-4 pb-4 min-h-[120px] relative">
                <AnimatePresence mode="wait">
                  {activeTab === "vision" && (
                    <motion.div
                      key="vision"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-4 top-0"
                    >
                      <p className="text-slate-700 text-lg leading-relaxed font-medium">
                        &quot;{VISION}&quot;
                      </p>
                    </motion.div>
                  )}
                  {activeTab === "mission" && (
                    <motion.div
                      key="mission"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-4 top-0"
                    >
                      <p className="text-slate-700 leading-relaxed font-medium">
                        {MISSION}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {badges.map((badge, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-200 hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-3 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <badge.icon size={24} />
                  </div>
                  <span className="text-xs font-bold text-center text-slate-700 leading-tight">{badge.label}</span>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Image Side (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.8 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl portrait aspect-[4/5] object-cover">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-600 to-slate-800 flex items-center justify-center">
                <span className="text-white text-opacity-50 text-sm">Photo</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-white">
                  <h3 className="text-3xl font-extrabold mb-1">Pendaftaran 2026</h3>
                  <p className="text-sm font-medium text-slate-200">Bergabunglah dengan ribuan siswa berprestasi lainnya.</p>
                </div>
              </div>
            </div>

            {/* Floating Element */}
            <motion.div 
              whileInView={{ y: [0, -15, 0] }}
              viewport={{ once: true, amount: 0 }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-8 -left-8 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 hidden md:flex z-20"
            >
              <div className="bg-accent/20 text-accent p-3 rounded-full">
                <Star size={28} className="fill-accent" />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-800">4.9/5</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rating Alumni</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
