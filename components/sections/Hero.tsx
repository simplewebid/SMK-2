"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_HEADLINE, TAGLINE, HERO_STATS } from "@/lib/constants";

export default function Hero() {
  // Stagger variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/90 to-primary/80 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-slate-800 flex items-center justify-center mix-blend-multiply w-full h-full">
          <span className="text-white text-opacity-50 text-sm">Photo</span>
        </div>
      </div>

      <div className="relative z-20">
        <div className="container mx-auto px-4 md:px-6 pt-24 pb-28 md:pb-32">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0 }}
            className="max-w-4xl text-center mx-auto lg:text-left lg:mx-0 lg:max-w-3xl"
          >
            <motion.div variants={item} className="inline-block mb-6">
              <span className="py-1.5 px-4 rounded-full bg-white/10 text-white border border-white/20 text-sm font-medium backdrop-blur-md shadow-lg">
                {TAGLINE}
              </span>
            </motion.div>
            
            <motion.h1 variants={item} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6 drop-shadow-lg">
              {HERO_HEADLINE}
            </motion.h1>
            
            <motion.p variants={item} className="text-lg md:text-xl text-slate-100 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 drop-shadow">
              Membangun karakter tangguh, mengasah keterampilan teknis, dan menyiapkan generasi profesional yang siap memimpin di era industri 4.0.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-lg h-14 px-8 shadow-xl shadow-primary/30 transition-all hover:-translate-y-1 group">
                Daftar Sekarang
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a href="#about" className="inline-flex items-center justify-center bg-transparent hover:bg-white/10 backdrop-blur-md text-white border-2 border-white/50 hover:border-white rounded-full font-bold text-lg h-14 px-8 transition-all">
                Pelajari Lebih Lanjut
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Floating Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-16 left-0 right-0 z-30 hidden md:block"
      >
        <div className="container mx-auto px-6">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
            <div className="grid grid-cols-4 divide-x divide-white/20">
              {HERO_STATS.map((stat, index) => (
                <div key={index} className="text-center px-4">
                  <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1 flex items-center justify-center">
                    {stat.value}
                    {stat.suffix && <span className="text-accent ml-1">{stat.suffix}</span>}
                  </div>
                  <p className="text-slate-300 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Decorative Wave/Shape at very bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-12 md:h-16 lg:h-20 text-slate-50 fill-current">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="fill-primary"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-23.84,0,0,0,0,0,0V0Z" opacity=".5" className="fill-white"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-background"></path>
        </svg>
      </div>
    </section>
  );
}
