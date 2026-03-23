"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { FACILITIES } from "@/lib/constants";

export default function Facilities() {
  const highlightColors = [
    "text-blue-500 bg-blue-500/10 border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]",
    "text-amber-500 bg-amber-500/10 border-amber-500/20 group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]",
    "text-emerald-500 bg-emerald-500/10 border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]",
    "text-rose-500 bg-rose-500/10 border-rose-500/20 group-hover:bg-rose-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(244,63,94,0.5)]",
    "text-purple-500 bg-purple-500/10 border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]",
    "text-cyan-500 bg-cyan-500/10 border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]",
  ];

  return (
    <section id="facilities" className="py-24 bg-slate-900 relative">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
        <div className="absolute top-40 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading 
          title="Fasilitas Unggulan" 
          subtitle="Infrastruktur dan sarana prasarana modern standar industri untuk menunjang proses kegiatan belajar mengajar yang optimal."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 max-w-7xl mx-auto">
          {FACILITIES.map((fac, idx) => {
            const colorClass = highlightColors[idx % highlightColors.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="h-full bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl transition-all duration-300 hover:bg-slate-800/80 hover:border-blue-400/40 hover:shadow-[0_20px_60px_-25px_rgba(59,91,219,0.7)] hover:-translate-y-2 relative overflow-hidden flex flex-col items-center text-center">

                  <div className="w-full h-48 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center mb-6">
                    <fac.icon size={48} className="text-white/60" />
                  </div>
                  
                  {/* Icon Block */}
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center border transition-all duration-300 mb-6 ${colorClass}`}>
                    <fac.icon size={40} className="transition-all duration-300 group-hover:scale-110" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold font-heading text-white mb-4 transition-colors">
                    {fac.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    {fac.description}
                  </p>

                  <div className="w-12 h-1 bg-slate-700 rounded-full group-hover:bg-primary transition-colors duration-300 mt-auto"></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
