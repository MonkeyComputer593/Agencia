import React from "react";
import { motion } from "motion/react";
import { Map } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="bg-white scroll-mt-20" id="about">
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[80vh] flex items-center justify-center overflow-hidden bg-black">
        <img
          src="/assets/logo-etsaa.png "
          alt="Amazon Jungle"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block"
          >
            Nuestra Esencia
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl lg:text-9xl font-black mb-6 tracking-tighter leading-none uppercase"
          >
            TOURS CON <br /> <span className="text-white/80">PROPÓSITO</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs lg:text-sm text-gray-300 max-w-xl mx-auto font-medium uppercase tracking-widest leading-relaxed"
          >
            Somos guardianes de la selva y narradores de la cultura ancestral.
            Descubre el corazón de la Amazonía con quienes mejor la conocen.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 lg:py-40 max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:space-y-10"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">
              01. Visión
            </span>
            <h3 className="text-2xl lg:text-4xl font-black uppercase tracking-tighter text-gray-900 leading-none">
              EL FUTURO DE LOS TOURS
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium uppercase tracking-widest">
              Ser el referente líder en tours de selva en Sudamérica,
              reconocidos por nuestra transparencia, ética y un compromiso
              inquebrantable con la conservación de la biodiversidad.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6 lg:space-y-10"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">
              02. Misión
            </span>
            <h3 className="text-2xl lg:text-4xl font-black uppercase tracking-tighter text-gray-900 leading-none">
              NUESTRO COMPROMISO
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium uppercase tracking-widest">
              Promover un turismo responsable que preserve el equilibrio
              ecológico y fortalezca la identidad cultural de las comunidades
              locales, creando puentes de respeto entre el viajero y la tierra.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Botón Explorar Tours */}
      <section className="py-8 lg:py-12 bg-[#F9F9F7]">
        <div className="text-center">
          <a
            href="#tours"
            className="inline-flex items-center gap-3 bg-[#F27D26] text-white px-8 lg:px-10 py-3.5 lg:py-4 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-orange-600 transition-colors"
          >
            <Map className="w-5 h-5" />
            Explorar Tours
          </a>
        </div>
      </section>

      {/* Raíces Profundas */}
      <section className="py-12 lg:py-40 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-32 items-center">
            <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-gray-200 order-2 lg:order-1">
              <img
                src="/assets/cultural-achuar.jpeg"
                alt="Raíces Profundas"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
            </div>
            <div className="space-y-6 lg:space-y-16 order-1 lg:order-2">
              <div className="space-y-4 lg:space-y-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">
                  Más que una agencia
                </span>
                <h2 className="text-3xl lg:text-8xl font-black text-gray-900 leading-none tracking-tighter uppercase">
                  Raíces <br /> <span className="text-gray-300">Profundas</span>
                </h2>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed font-medium uppercase tracking-widest">
                ETSAATOURS nace de la pasión por los rincones más vírgenes de
                nuestro planeta. No somos solo guías; somos parte de un
                ecosistema que protegemos. Cada tour que diseñamos está pensado
                para minimizar la huella de carbono y maximizar el beneficio
                para las familias que habitan el territorio.
              </p>
              <div className="grid grid-cols-2 gap-6 lg:gap-12 pt-6 lg:pt-16 border-t border-gray-200">
                <div>
                  <span className="text-4xl lg:text-7xl font-black text-gray-900 tracking-tighter">
                    15+
                  </span>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mt-3 lg:mt-6">
                    Años de Experiencia
                  </p>
                </div>
                <div>
                  <span className="text-4xl lg:text-7xl font-black text-gray-900 tracking-tighter">
                    40+
                  </span>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mt-3 lg:mt-6">
                    Comunidades Aliadas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
