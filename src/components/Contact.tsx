"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Mail, MapPin, Download } from "lucide-react";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L.057 23.571a.75.75 0 0 0 .92.921l5.82-1.525A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.694 9.694 0 0 1-4.946-1.354l-.355-.211-3.674.963.981-3.584-.232-.369A9.712 9.712 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
  </svg>
);

const contactItems = [
  {
    icon: Phone,
    label: "Teléfono",
    value: "+54 11 7905-4225",
    href: "tel:+5401179054225",
    desc: "Disponible de lunes a viernes",
    whatsapp: false,
  },
  {
    icon: Mail,
    label: "Email",
    value: "faramesa50@gmail.com",
    href: "mailto:faramesa50@gmail.com",
    desc: "Respondo en menos de 24 hs.",
    whatsapp: false,
  },
  {
    icon: MapPin,
    label: "WhatsApp",
    value: "11 7905-4225",
    href: "https://wa.me/541179054225",
    desc: "Escribime directo por WhatsApp",
    whatsapp: true,
  },
  {
    icon: MapPin,
    label: "LinkedIn",
    value: "fara-mesa",
    href: "https://www.linkedin.com/in/fara-mesa-7b4a033b4/",
    desc: "Ver perfil profesional",
    whatsapp: false,
    linkedin: true,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contacto" className="py-28 bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#dce9f5] to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#f0f6fc] rounded-full opacity-40 blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#3b6ba8] mb-4">
            Contacto
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2332] leading-tight mb-4">
            ¡Hablemos <span className="text-[#1d3461]">hoy!</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            Estoy disponible para nuevas oportunidades laborales en CABA y
            alrededores.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            const borderClass = item.whatsapp
              ? "border-[#25D366]/30 hover:border-[#25D366]"
              : (item as { linkedin?: boolean }).linkedin
              ? "border-[#0077B5]/30 hover:border-[#0077B5]"
              : "border-slate-100 hover:border-[#b8d0eb]";

            const iconBgClass = item.whatsapp
              ? "bg-[#e7fded] group-hover:bg-[#25D366]"
              : (item as { linkedin?: boolean }).linkedin
              ? "bg-[#e8f4fb] group-hover:bg-[#0077B5]"
              : "bg-[#f0f6fc] group-hover:bg-[#1d3461]";

            const inner = (
              <div className={`group bg-white border rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center h-full flex flex-col items-center justify-center ${borderClass}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors duration-300 ${iconBgClass}`}>
                  {item.whatsapp ? (
                    <span className="text-[#25D366] group-hover:text-white transition-colors duration-300">
                      <WhatsAppIcon />
                    </span>
                  ) : (item as { linkedin?: boolean }).linkedin ? (
                    <span className="text-[#0077B5] group-hover:text-white transition-colors duration-300">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </span>
                  ) : (
                    <Icon
                      size={24}
                      className="text-[#1d3461] group-hover:text-white transition-colors duration-300"
                    />
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
                  {item.label}
                </p>
                <p className="font-bold text-[#1a2332] text-base mb-1.5 group-hover:text-[#1d3461] transition-colors">
                  {item.value}
                </p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            );

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i + 0.2 }}
              >
                {item.href ? (
                  <a href={item.href} className="block h-full cursor-pointer">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative bg-[#1d3461] rounded-3xl p-10 lg:p-14 text-center overflow-hidden"
        >
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "30px 30px",
            }}
          />
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#3b6ba8] rounded-full opacity-10 blur-2xl translate-x-1/3 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#85afd9] rounded-full opacity-10 blur-2xl -translate-x-1/3 translate-y-1/2" />

          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              ¿Buscás una profesional organizada y comprometida?
            </h3>
            <p className="text-[#85afd9] mb-8 max-w-lg mx-auto">
              Descargá mi CV o contactame directamente. Estoy lista para sumarme
              a tu equipo.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/CV-Fara-Mesa-Administrativa.pdf"
                download
                className="inline-flex items-center justify-center gap-2 bg-white text-[#1d3461] px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-[#f0f6fc] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Download size={16} />
                Descargar CV
              </a>
              <a
                href="https://wa.me/541179054225"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#20b858] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
              <a
                href="https://www.linkedin.com/in/fara-mesa-7b4a033b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a
                href="mailto:faramesa50@gmail.com"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail size={16} />
                Escribir email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
