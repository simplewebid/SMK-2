"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROGRAMS } from "@/lib/constants";

export default function Programs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="programs" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Program Keahlian" 
          subtitle="Pilihan program studi unggulan yang disesuaikan dengan permintaan kualifikasi industri masa kini."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-16 max-w-6xl mx-auto"
        >
          {PROGRAMS.map((program) => (
            <motion.div key={program.id} variants={itemVariants} className="h-full">
              <div className="h-full group relative overflow-hidden bg-white rounded-3xl p-8 border border-slate-100 flex flex-col hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-blue-500/10 hover:border-blue-200 hover:-translate-y-2 transition-all duration-300">
                {/* Decorative Background Glow */}
                <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${program.colorClass} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500`}></div>
                
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.colorClass} text-white flex items-center justify-center mb-6 shadow-md transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                  <program.icon size={32} />
                </div>
                
                <h3 className="text-2xl font-bold font-heading text-slate-800 mb-4 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                  {program.description}
                </p>
                
                <div className="mt-auto">
                  <a href="#" className={`inline-flex items-center font-bold text-sm uppercase tracking-wider relative overflow-hidden group/link`}>
                    <span className={`bg-gradient-to-r ${program.colorClass} bg-clip-text text-transparent`}>
                      Selengkapnya
                    </span>
                    <ArrowRight size={16} className={`ml-2 text-primary opacity-70 group-hover/link:translate-x-1 transition-transform`} />
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary transform scale-x-0 origin-left group-hover/link:scale-x-100 transition-transform duration-300"></span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
