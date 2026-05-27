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
  FileSpreadsheet,
  FolderOpen,
  FileText,
  Calendar,
  Mail,
  Monitor,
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

const tools = [
  {
    icon: FileSpreadsheet,
    label: "Microsoft Excel",
    desc: "Tablas, fórmulas y análisis de datos",
    accent: "bg-[#1D6F42]",
    badge: "bg-[#e6f4ee] text-[#1D6F42]",
  },
  {
    icon: FileSpreadsheet,
    label: "Google Sheets",
    desc: "Planillas colaborativas en la nube",
    accent: "bg-[#0F9D58]",
    badge: "bg-[#e6f5ec] text-[#0F9D58]",
  },
  {
    icon: FolderOpen,
    label: "Google Drive",
    desc: "Almacenamiento y gestión de archivos",
    accent: "bg-[#4285F4]",
    badge: "bg-[#e8f0fe] text-[#4285F4]",
  },
  {
    icon: FileText,
    label: "Google Docs",
    desc: "Documentos y redacción profesional",
    accent: "bg-[#1a73e8]",
    badge: "bg-[#e8f0fe] text-[#1a73e8]",
  },
  {
    icon: Calendar,
    label: "Google Calendar",
    desc: "Agenda y coordinación de reuniones",
    accent: "bg-[#DB4437]",
    badge: "bg-[#fce8e6] text-[#DB4437]",
  },
  {
    icon: Mail,
    label: "Gmail Profesional",
    desc: "Comunicación corporativa y gestión de correo",
    accent: "bg-[#EA4335]",
    badge: "bg-[#fce8e6] text-[#EA4335]",
  },
  {
    icon: Monitor,
    label: "Suite Office 365",
    desc: "Word, PowerPoint y entorno Microsoft",
    accent: "bg-[#D83B01]",
    badge: "bg-[#fdf0eb] text-[#D83B01]",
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

        {/* Herramientas digitales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#dce9f5]" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#3b6ba8] px-4">
              Herramientas digitales
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#dce9f5]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {tools.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={tool.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.65 + 0.07 * i }}
                  className="group flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-xl hover:border-slate-200 hover:shadow-md transition-all duration-200 cursor-default"
                >
                  <div
                    className={`w-10 h-10 rounded-lg ${tool.accent} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-sm`}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1a2332] leading-tight truncate">
                      {tool.label}
                    </p>
                    <p className="text-xs text-slate-400 leading-snug mt-0.5 line-clamp-2">
                      {tool.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
