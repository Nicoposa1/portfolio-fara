"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const jobs = [
  {
    company: "Juguetería Cebra",
    location: "CABA",
    period: "02/2026 – Actualidad",
    role: "Asistente Administrativa y Atención al Cliente",
    description:
      "Manejo de caja, control de stock y organización operativa del local.",
    current: true,
  },
  {
    company: "Clásico Store",
    location: "Trelew, Chubut",
    period: "2022 – 2025",
    role: "Encargada de Local",
    description:
      "Manejo de caja, coordinación del equipo de trabajo y gestión general del funcionamiento del local.",
    current: false,
  },
  {
    company: "Royal Prestige",
    location: "Trelew, Chubut",
    period: "03/2021 – 12/2022",
    role: "Atención al Cliente y Soporte Comercial",
    description:
      "Capacitación de vendedores y asesoramiento personalizado a clientes.",
    current: false,
  },
  {
    company: "Galería Fénix",
    location: "Trelew, Chubut",
    period: "04/2019 – 09/2019",
    role: "Atención al Cliente",
    description: "Atención al cliente, manejo de caja y control de mercadería.",
    current: false,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experiencia" className="py-28 bg-[#f8fafc] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#3b6ba8] mb-4">
            Trayectoria
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2332] leading-tight">
            Experiencia <span className="text-[#1d3461]">laboral</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#dce9f5] via-[#b8d0eb] to-[#dce9f5] hidden sm:block" />

          <div className="flex flex-col gap-8">
            {jobs.map((job, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * i + 0.2 }}
                  className={`relative flex items-start gap-6 ${
                    isLeft
                      ? "lg:flex-row"
                      : "lg:flex-row-reverse"
                  } flex-row sm:pl-14 lg:pl-0`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[17px] sm:left-[19px] lg:left-1/2 lg:-translate-x-1/2 top-6 z-10 hidden sm:flex items-center justify-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 border-white shadow-md flex items-center justify-center ${
                        job.current ? "bg-[#1d3461]" : "bg-[#85afd9]"
                      }`}
                    >
                      {job.current && (
                        <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      )}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`flex-1 ${
                      isLeft ? "lg:pr-12 lg:text-right" : "lg:pl-12 lg:text-left"
                    } max-w-full lg:max-w-[calc(50%-2rem)]`}
                  >
                    <div className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-[#b8d0eb] transition-all duration-300 hover:-translate-y-1">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                        <div
                          className={`${
                            isLeft ? "lg:order-last" : ""
                          } flex-shrink-0`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              job.current
                                ? "bg-[#1d3461]"
                                : "bg-[#f0f6fc]"
                            }`}
                          >
                            <Briefcase
                              size={18}
                              className={
                                job.current ? "text-white" : "text-[#3b6ba8]"
                              }
                            />
                          </div>
                        </div>
                        <div className={`flex-1 ${isLeft ? "lg:text-right" : ""}`}>
                          <h3 className="font-bold text-[#1a2332] text-lg leading-tight">
                            {job.company}
                          </h3>
                          <p className="text-[#3b6ba8] font-semibold text-sm mt-0.5">
                            {job.role}
                          </p>
                        </div>
                      </div>

                      {/* Meta */}
                      <div
                        className={`flex flex-wrap gap-3 mb-4 ${
                          isLeft ? "lg:justify-end" : ""
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                          <Calendar size={12} />
                          {job.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                          <MapPin size={12} />
                          {job.location}
                        </span>
                        {job.current && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-[#1d3461] px-2.5 py-0.5 rounded-full">
                            Actual
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p
                        className={`text-slate-500 text-sm leading-relaxed ${
                          isLeft ? "lg:text-right" : ""
                        }`}
                      >
                        {job.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for opposite side in lg */}
                  <div className="hidden lg:block flex-1 max-w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
