"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Heart } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Educación", href: "#educacion" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0d1f3c] text-white relative overflow-hidden">
      {/* Top decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3b6ba8]/40 to-transparent" />

      {/* Background shapes */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1d3461] rounded-full opacity-20 blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-white mb-2">Fara Ailen Mesa</h3>
              <p className="text-[#5b8dc5] text-sm mb-6 font-medium">
                Asistente Administrativa · CABA
              </p>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                Profesional comprometida con la excelencia operativa y el
                trabajo colaborativo.
              </p>
            </motion.div>
          </div>

          {/* Navigation */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-5">
                Navegación
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200 cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-5">
                Contacto directo
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:+5401179054225"
                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#1d3461] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3b6ba8] transition-colors">
                      <Phone size={14} />
                    </div>
                    11 7905-4225
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:faramesa50@gmail.com"
                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#1d3461] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3b6ba8] transition-colors">
                      <Mail size={14} />
                    </div>
                    faramesa50@gmail.com
                  </a>
                </li>
                <li>
                  <span className="flex items-center gap-3 text-sm text-slate-400">
                    <div className="w-8 h-8 rounded-lg bg-[#1d3461] flex items-center justify-center flex-shrink-0">
                      <MapPin size={14} />
                    </div>
                    CABA, Argentina
                  </span>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/fara-mesa-7b4a033b4/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-[#0077B5] transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#1d3461] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0077B5] transition-colors">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </div>
                    linkedin.com/in/fara-mesa
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1d3461] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            Hecho con <Heart size={11} className="text-[#5b8dc5]" /> para oportunidades en CABA
          </p>
        </div>
      </div>
    </footer>
  );
}
