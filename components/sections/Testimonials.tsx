"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    hiddenRight: { x: "100%", opacity: 0 },
    hiddenLeft: { x: "-100%", opacity: 0 },
    visible: { x: "0", opacity: 1, transition: { duration: 0.6 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.4 } },
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 bg-slate-900 relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,91,219,0.16),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(245,158,11,0.14),transparent_32%)]"></div>
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center">
        <SectionHeading 
          title="Kisah & Ulasan" 
          subtitle="Dengar langsung testimoni dari para alumni sukses dan orang tua siswa yang telah merasakan manfaat nyata pendidikan kami."
          light
        />

        <div className="relative w-full max-w-4xl mx-auto mt-16 min-h-[350px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial={direction === 1 ? "hiddenRight" : "hiddenLeft"}
              whileInView="visible"
              viewport={{ once: true, amount: 0 }}
              exit="exit"
              className="w-full absolute inset-0 inset-y-0"
            >
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative">
                <div className="absolute top-0 right-12 transform -translate-y-1/2">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg border-4 border-slate-900 text-white">
                    <Quote size={24} className="fill-current" />
                  </div>
                </div>

                <div className="flex gap-1 mb-8 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-slate-700 font-medium leading-relaxed italic mb-10">
                  &quot;{TESTIMONIALS[currentIndex].content}&quot;
                </p>
                
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {TESTIMONIALS[currentIndex].name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-extrabold text-slate-900 text-lg tracking-tight">
                      {TESTIMONIALS[currentIndex].name}
                    </h4>
                    <p className="text-sm font-semibold text-primary uppercase tracking-wider">
                      {TESTIMONIALS[currentIndex].role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 flex items-center gap-6">
            <button 
              onClick={handlePrev} 
              className="w-12 h-12 rounded-full border border-slate-700 text-slate-400 flex items-center justify-center hover:bg-white hover:text-slate-900 hover:border-white transition-all focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-3">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? "bg-primary w-8" : "bg-slate-700 w-2.5 hover:bg-slate-500"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={handleNext} 
              className="w-12 h-12 rounded-full border border-slate-700 text-slate-400 flex items-center justify-center hover:bg-white hover:text-slate-900 hover:border-white transition-all focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
