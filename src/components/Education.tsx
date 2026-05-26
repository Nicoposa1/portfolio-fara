"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="educacion" className="py-28 bg-[#f8fafc] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#3b6ba8] mb-4">
            Formación
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2332] leading-tight">
            <span className="text-[#1d3461]">Educación</span>
          </h2>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-2xl"
          >
            <div className="group bg-white rounded-2xl border border-slate-100 p-8 shadow-sm hover:shadow-md hover:border-[#b8d0eb] transition-all duration-300">
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#1d3461] flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                  <GraduationCap size={26} className="text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-semibold bg-[#f0f6fc] text-[#1d3461] px-3 py-1 rounded-full border border-[#dce9f5]">
                      Completo
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#1a2332] leading-tight mb-1">
                    Secundario Completo
                  </h3>
                  <p className="text-[#3b6ba8] font-semibold text-sm mb-4">
                    Orientación: Ciencias Naturales
                  </p>

                  <div className="h-px bg-slate-100 mb-4" />

                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start gap-2.5">
                      <BookOpen size={15} className="text-slate-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-sm font-medium">
                        Colegio N° 751 &ldquo;Dr. Luis Federico Leloir&rdquo;
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin size={15} className="text-slate-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-500 text-sm">
                        Trelew, Chubut
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
