"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  // Handle scroll effects and active link detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let current = "";
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = `#${section}`;
            break;
          }
        }
      }
      if (current) setActiveHash(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3" 
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      whileInView={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 z-50 group">
            <div className={`p-2 rounded-lg transition-colors ${isScrolled ? 'bg-primary text-white' : 'bg-white/20 text-white backdrop-blur-sm group-hover:bg-white/30'}`}>
              <GraduationCap size={24} />
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-lg leading-tight transition-colors ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
                SMK N 2
              </span>
              <span className={`text-xs font-medium tracking-widest uppercase transition-colors ${isScrolled ? 'text-primary' : 'text-slate-300'}`}>
                Sarolangun
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all relative ${
                  isScrolled ? 'text-slate-600 hover:text-primary' : 'text-slate-200 hover:text-white'
                } ${activeHash === link.href ? (isScrolled ? 'text-primary' : 'text-white') : ''}`}
              >
                {link.label}
                {activeHash === link.href && (
                  <motion.div 
                    layoutId="active-nav"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 mx-4 rounded-t-full ${isScrolled ? 'bg-primary' : 'bg-white'}`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4 z-50">
            <a 
              href="#contact"
              className={`hidden md:flex inline-flex items-center justify-center h-10 px-6 rounded-full font-semibold shadow-md hover:shadow-lg transition-all ${
                !isScrolled ? 'bg-white text-primary hover:bg-slate-50' : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              Daftar Sekarang
            </a>
            
            <button 
              className={`md:hidden p-2 rounded-md ${isScrolled ? 'text-slate-900' : 'text-white'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 1, height: 0 }}
            whileInView={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 pt-20 bg-slate-900/95 backdrop-blur-xl z-40 md:hidden flex flex-col"
          >
            <div className="flex flex-col gap-4 p-6 mt-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 1, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-2xl font-bold py-2 border-b border-white/10 ${
                    activeHash === link.href ? 'text-primary-400' : 'text-white'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.1 }}
                className="mt-8"
              >
                <a 
                  href="#contact" 
                  onClick={() => setIsMobileMenuOpen(false)} 
                  className="flex items-center justify-center h-14 w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg"
                >
                  Daftar Sekarang
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
