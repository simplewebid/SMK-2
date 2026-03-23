"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, Star, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ACHIEVEMENTS } from "@/lib/constants";

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);

  const getIcon = (category: string) => {
    switch (category) {
      case "Akademik": return <Award size={24} className="text-blue-500" />;
      case "Olahraga": return <Medal size={24} className="text-amber-500" />;
      case "Ekstrakurikuler": return <Star size={24} className="text-purple-500" />;
      default: return <Trophy size={24} className="text-emerald-500" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Nasional": return "bg-rose-100 text-rose-700 border-rose-200";
      case "Provinsi": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "Kabupaten": return "bg-sky-100 text-sky-700 border-sky-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <section id="achievements" className="py-24 bg-white relative" ref={containerRef}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading 
            title="Prestasi Gemilang" 
            subtitle="Bukti nyata komitmen kami dalam mencetak generasi juara, di bidang akademik maupun ekstrakurikuler."
            align="left"
            className="mb-0"
          />
          <div className="flex items-center gap-2 text-primary font-semibold shrink-0 bg-primary-50 px-4 py-2 rounded-full border border-primary-100">
            <TrendingUp size={20} />
            <span>Terus Berprestasi</span>
          </div>
        </div>

        {/* Masonry-style CSS Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.5, delay: idx % 3 * 0.1 }}
              className="break-inside-avoid"
            >
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-amber-400/20 hover:border-amber-200 hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 ring-1 ring-slate-100 shadow-sm">
                    {getIcon(item.category)}
                  </div>
                  <span className="bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {item.year}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md border uppercase tracking-wider ${getLevelColor(item.level)}`}>
                    {item.level}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-slate-600 uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold font-heading text-slate-800 leading-tight group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
