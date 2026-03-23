"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Image as ImageIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const categories = ["Semua", "Akademik", "Olahraga", "Ekstrakurikuler", "Lainnya"];

  const filteredImages = activeCategory === "Semua" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Galeri Memori" 
          subtitle="Goresan potret kegiatan dan keseruan siswa-siswi SMK N 2 Sarolangun dari berbagai momen istimewa."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-12 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 pointer-events-auto shadow-sm ${
                activeCategory === category
                  ? "bg-primary text-white shadow-primary/30"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* CSS Masonry-ish Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]"
        >
          <AnimatePresence>
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={`${img.src}-${idx}`}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/70 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 ${img.spanClass || 'col-span-1 row-span-1 shadow-sm'}`}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-in-out">
                  <ImageIcon size={48} className="text-white/60" />
                </div>
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                
                {/* Search Icon */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100 pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/50">
                    <Search size={24} />
                  </div>
                </div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                  <span className="text-white font-medium text-sm block truncate relative top-4 group-hover:top-0 transition-all duration-300">
                    {img.alt}
                  </span>
                  <span className="text-primary-300 text-xs font-bold uppercase tracking-wider relative top-4 group-hover:top-0 transition-all duration-500 delay-75">
                    {img.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
