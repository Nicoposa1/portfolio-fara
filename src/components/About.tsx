"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Gestión de equipos y liderazgo operativo",
  "Control financiero y manejo de caja",
  "Organización y optimización de procesos",
  "Comunicación efectiva con clientes y proveedores",
  "Manejo avanzado de Google Workspace",
  "Excel y Sheets para análisis de datos",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="sobre-mi" className="py-28 bg-white relative">
      {/* Top divider decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left column — label + visual accent */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:w-80 flex-shrink-0 text-center lg:text-left"
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#3b6ba8] mb-4">
              Sobre mí
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2332] leading-tight mb-6">
              Perfil
              <br />
              <span className="text-[#1d3461]">profesional</span>
            </h2>

            {/* Decorative card */}
            <div className="hidden lg:block mt-8 p-6 bg-[#f0f6fc] rounded-2xl border border-[#dce9f5]">
              <div className="text-3xl font-black text-[#1d3461] mb-1">+4</div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-4">
                años de experiencia
              </div>
              <div className="w-full h-px bg-[#dce9f5] mb-4" />
              <div className="text-3xl font-black text-[#1d3461] mb-1">4</div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                empresas gestionadas
              </div>
            </div>
          </motion.div>

          {/* Right column — content */}
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-lg text-slate-600 leading-relaxed mb-10"
            >
              Profesional con sólida experiencia en gestión de locales
              comerciales y coordinación de equipos. Especializada en
              organización de operaciones, control de stock, manejo de recursos
              financieros y atención al cliente. Capacidad para supervisar
              personal, optimizar procesos administrativos y garantizar el
              cumplimiento de objetivos organizacionales. Con dominio de
              herramientas digitales como Google Workspace (Sheets, Drive, Docs,
              Calendar y Gmail) y Microsoft Excel, orientada a la eficiencia y
              la gestión documental moderna.
            </motion.p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-xl border border-slate-100 hover:border-[#b8d0eb] hover:bg-[#f0f6fc] transition-all duration-200 group"
                >
                  <CheckCircle
                    size={18}
                    className="text-[#3b6ba8] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform"
                  />
                  <span className="text-sm text-slate-600 font-medium leading-snug">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Mobile stats */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="lg:hidden mt-8 flex gap-8 justify-center"
            >
              <div className="text-center">
                <div className="text-3xl font-black text-[#1d3461]">+4</div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">
                  años exp.
                </div>
              </div>
              <div className="w-px bg-slate-100" />
              <div className="text-center">
                <div className="text-3xl font-black text-[#1d3461]">4</div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">
                  empresas
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
