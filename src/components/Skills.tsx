"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ClipboardList,
  HeadphonesIcon,
  Wallet,
  Package,
  Users,
  MessageSquare,
  Puzzle,
  Settings,
} from "lucide-react";

const skills = [
  {
    icon: ClipboardList,
    label: "Gestión administrativa",
    desc: "Organización de documentación y procesos internos",
    color: "bg-[#1d3461]",
  },
  {
    icon: HeadphonesIcon,
    label: "Atención al cliente",
    desc: "Asesoramiento personalizado y resolución de necesidades",
    color: "bg-[#244070]",
  },
  {
    icon: Wallet,
    label: "Manejo de caja",
    desc: "Control de ingresos, egresos y cierre de caja",
    color: "bg-[#2d5086]",
  },
  {
    icon: Package,
    label: "Control de stock",
    desc: "Gestión de inventario y seguimiento de mercadería",
    color: "bg-[#3b6ba8]",
  },
  {
    icon: Users,
    label: "Trabajo en equipo",
    desc: "Colaboración y liderazgo en grupos de trabajo",
    color: "bg-[#1d3461]",
  },
  {
    icon: Puzzle,
    label: "Resolución de conflictos",
    desc: "Manejo de situaciones complejas con criterio",
    color: "bg-[#244070]",
  },
  {
    icon: MessageSquare,
    label: "Comunicación efectiva",
    desc: "Interacción clara con clientes y colaboradores",
    color: "bg-[#2d5086]",
  },
  {
    icon: Settings,
    label: "Organización operativa",
    desc: "Optimización de flujos y procedimientos comerciales",
    color: "bg-[#3b6ba8]",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="habilidades" className="py-28 bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#3b6ba8] mb-4">
            Competencias
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2332] leading-tight">
            Mis <span className="text-[#1d3461]">habilidades</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i + 0.2 }}
                className="group relative p-6 bg-white border border-slate-100 rounded-2xl hover:border-[#b8d0eb] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-default"
              >
                {/* Hover background fill */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#f0f6fc] to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-[#1a2332] text-sm leading-snug mb-2 group-hover:text-[#1d3461] transition-colors">
                    {skill.label}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
