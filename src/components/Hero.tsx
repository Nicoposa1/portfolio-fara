"use client";

import { motion } from "framer-motion";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const handleContact = () => {
    const el = document.querySelector("#contacto");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-white via-[#f0f6fc] to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-[#dce9f5] rounded-full opacity-20 blur-3xl translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#b8d0eb] rounded-full opacity-10 blur-3xl -translate-x-1/2" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(#1d3461 1px, transparent 1px), linear-gradient(90deg, #1d3461 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-20">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#f0f6fc] border border-[#dce9f5] text-[#1d3461] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b6ba8] animate-pulse" />
              Disponible para trabajar · CABA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl lg:text-6xl font-bold text-[#1a2332] leading-tight tracking-tight mb-4"
            >
              Fara Ailen
              <br />
              <span className="text-[#1d3461]">Mesa</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl text-[#3b6ba8] font-medium mb-6 tracking-wide"
            >
              Asistente Administrativa · Coordinación Operativa
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-slate-500 text-lg leading-relaxed max-w-xl mb-8 mx-auto lg:mx-0"
            >
              Experiencia en gestión administrativa, atención al cliente y
              coordinación de operaciones. Manejo de Google Workspace,
              Excel y herramientas de oficina modernas.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10"
            >
              <a
                href="/CV-Fara-Mesa-Administrativa.pdf"
                download
                className="inline-flex items-center justify-center gap-2 bg-[#1d3461] text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#244070] transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <Download size={16} />
                Descargar CV
              </a>
              <a
                href="https://wa.me/541179054225"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#20b858] transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L.057 23.571a.75.75 0 0 0 .92.921l5.82-1.525A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.694 9.694 0 0 1-4.946-1.354l-.355-.211-3.674.963.981-3.584-.232-.369A9.712 9.712 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                </svg>
                WhatsApp
              </a>
              <button
                onClick={handleContact}
                className="inline-flex items-center justify-center gap-2 bg-white text-[#1d3461] border border-[#b8d0eb] px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#f0f6fc] hover:border-[#3b6ba8] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail size={16} />
                Contactar
              </button>
            </motion.div>

            {/* Quick info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start text-sm text-slate-400"
            >
              <span className="flex items-center justify-center lg:justify-start gap-1.5">
                <MapPin size={14} className="text-[#3b6ba8]" />
                CABA, Argentina
              </span>
              <span className="flex items-center justify-center lg:justify-start gap-1.5">
                <Phone size={14} className="text-[#3b6ba8]" />
                11 7905-4225
              </span>
              <span className="flex items-center justify-center lg:justify-start gap-1.5">
                <Mail size={14} className="text-[#3b6ba8]" />
                faramesa50@gmail.com
              </span>
              <a
                href="https://www.linkedin.com/in/fara-mesa-7b4a033b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center lg:justify-start gap-1.5 hover:text-[#0077B5] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-[#3b6ba8]" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#3b6ba8] to-[#1d3461] opacity-10 blur-xl scale-110" />
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#dce9f5] to-[#b8d0eb] opacity-60" />

              {/* Photo frame */}
              <div className="relative w-72 h-80 lg:w-80 lg:h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-[#f0f6fc] to-[#dce9f5] border border-white shadow-2xl">
                <Image
                  src="/foto-fara.png"
                  alt="Fara Ailen Mesa"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#f0f6fc] flex items-center justify-center">
                  <span className="text-base">📋</span>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                    Experiencia
                  </p>
                  <p className="text-sm font-bold text-[#1d3461]">+4 años</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#f0f6fc] flex items-center justify-center">
                  <span className="text-base">⭐</span>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                    Sector
                  </p>
                  <p className="text-sm font-bold text-[#1d3461]">Comercial</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-300 tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-slate-300 to-transparent"
        />
      </motion.div>
    </section>
  );
}
