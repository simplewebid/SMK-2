"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Hubungi Kami" 
          subtitle="Punya pertanyaan terkait PPDB atau program sekolah? Jangan ragu untuk menghubungi kami."
        />

        <div className="grid lg:grid-cols-2 gap-12 mt-16 max-w-6xl mx-auto">
          
          {/* Contact Info (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col h-full"
          >
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {CONTACT_INFO.map((info, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-200 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                    <info.icon size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{info.title}</h4>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-slate-600 font-medium text-sm leading-relaxed">{detail}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Google Maps Embed */}
            <div className="flex-grow w-full rounded-2xl overflow-hidden shadow-sm border border-slate-100 min-h-[300px] relative bg-slate-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15933.208154143217!2d102.66315805541991!3d-2.296561399999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e2d93d39db7a783%3A0xe5a363d6bfaa252a!2sSMK%20Negeri%202%20Sarolangun!5e0!3m2!1sid!2sid!4v1714574928345!5m2!1sid!2sid" 
                className="absolute inset-0 w-full h-full border-0" 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi SMK N 2 Sarolangun"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-8 md:p-10 h-full">
              <div className="mb-8">
                <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">Kirim Pesan</h3>
                <p className="text-slate-600">Isi form di bawah ini dan tim admin kami akan membalas secepatnya.</p>
              </div>

              <form className="space-y-6">
                <div className="space-y-2 relative">
                  <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">Nama Lengkap</label>
                  <Input id="name" placeholder="Budi Santoso" className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:ring-offset-2" required />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">Email</label>
                    <Input id="email" type="email" placeholder="budi@example.com" className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:ring-offset-2" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-slate-700 ml-1">No. WhatsApp</label>
                    <Input id="phone" type="tel" placeholder="0812-3456-7890" className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:ring-offset-2" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1">Isi Pesan / Pertanyaan</label>
                  <Textarea id="message" placeholder="Tuliskan pesan Anda di sini..." className="min-h-[150px] bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:ring-offset-2 resize-y" required />
                </div>
                
                <Button type="button" size="lg" className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl text-lg group">
                  Kirim Pesan
                  <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
                
                <p className="text-xs text-center text-slate-500 font-medium mt-4">
                  Dengan mengirim pesan ini, Anda menyetujui kebijakan privasi kami.
                </p>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
