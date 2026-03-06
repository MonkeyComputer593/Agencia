import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "¿Cómo me apunto a la expedición?",
    answer:
      "Presionando el botón RESERVAR, se te abrirá un formulario en el cual te haremos algunas preguntas para saber si tienes el perfil ideal para sumarte a la expedición. Para nosotros es sumo importante el grupo, por eso nos tomamos esto en serio, te recomendamos tomarte el tiempo necesario para rellenarlo y explicarnos al detalle tus motivaciones y por qué quieres ser parte de esta experiencia única.",
  },
  {
    question: "¿Cuándo y cómo tengo que pagar?",
    answer:
      "Recibirás un email felicitándote y adjuntando un enlace para el pago de la fianza a través de tarjeta de crédito, una vez completes el pago recibirás un enlace para añadirte al grupo de WhatsApp, oficialmente formarás parte de la expedición. El pago final se realizará ya una vez estés en el grupo de WhatsApp junto al líder de expedición quien ayudará en todo momento con la preparación previa al viaje. Recuerda que nos reservamos el derecho de modificar los métodos de pago, ya sea online o en efectivo, y los montos correspondientes, pudiendo convertirlos en uno único o dividirlos.",
  },
  {
    question: "¿Cómo hago para llegar al punto de inicio de la expedición?",
    answer:
      "En nuestras expediciones no incluimos los vuelos para que se pueda unir gente de todo el mundo. Una vez seleccionado para participar en la aventura, serás introducido en un grupo de WhatsApp privado de esa expedición. Nuestro Líder de Expedición te ayudará a encontrar las mejores combinaciones aéreas.",
  },
  {
    question: "¿Una vez llegue al destino que debo hacer?",
    answer:
      "Dependiendo del tour, avisaremos del día y el lugar de encuentro. No habrá problema, ya que todos nos conoceremos previamente en los grupos de WhatsApp.",
  },

  {
    question: "Información sobre Habitaciones y Dormitorios en Nuestros Tours",
    answer:
      "En nuestros tours, las habitaciones siempre se comparten con otros participantes. Si prefieres una habitación individual, se aplicará un suplemento adicional.",
  },
  {
    question:
      "Si he pagado el tour y finalmente no puedo ir al viaje… ¿hacéis devoluciones?",
    answer:
      "El depósito inicial y los pagos subsiguientes no serán reembolsables ni se aplicarán como descuentos en futuras expediciones, dado que cubren los costos asociados con la gestión de tu reserva y el esfuerzo de nuestro equipo, así como los pagos anticipados que frecuentemente tenemos que efectuar de acuerdo con los espacios reservados.",
  },
  {
    question:
      "¿Hay algún límite en la edad para poder acudir a una expedición?",
    answer:
      "Para poder acceder a nuestras expediciones debes ser mayor de edad (18 años), en caso contrario has de ir acompañado de tus padres o tutores legales.",
  },
  {
    question: "Tengo una discapacidad ¿Puede acudir a la expedición?",
    answer:
      "En este caso, debemos estudiar la situación dependiendo de la expedición. Algunas de nuestras aventuras exigen un serio desgaste físico.",
  },
  {
    question:
      "¿Realizan algún tipo de actividad o deporte el cual requiere experiencia previa?",
    answer:
      "Contamos con todos los implementos con tablas de SUP. También tenemos experiencias para aprender/entrenar en ambas modalidades. Due to this, no tener la suficiente experiencia no es problema, se puede entrenar previamente. En caso de que en un tour se vaya a hacer una actividad de riesgo se avisaría con antelación.",
  },

  {
    question: "¿Recomiendan contratar algún seguro de viaje y pertenencias?",
    answer:
      "Nosotros incluimos seguros médicos a todos los integrantes de las expediciones. En caso de que una persona quiera comprar un seguro con más cobertura, puede hacerlo por su cuenta.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 lg:py-32 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 lg:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#F27D26] text-[10px] font-bold uppercase tracking-[0.4em]"
          >
            Preguntas Frecuentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl lg:text-5xl font-black text-gray-900 tracking-tighter leading-none uppercase mt-3 lg:mt-4"
          >
            PREGUNTAS Y <span className="text-gray-300">RESPUESTAS</span>
          </motion.h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-2 lg:space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-4 lg:p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-xs lg:text-sm font-bold text-gray-900 uppercase tracking-wide pr-3 lg:pr-4 leading-tight">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-4 lg:w-5 h-4 lg:h-5 text-[#F27D26] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 lg:w-5 h-4 lg:h-5 text-gray-400 shrink-0" />
                )}
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-60" : "max-h-0"
                }`}
              >
                <p className="px-4 lg:px-5 pb-4 lg:pb-5 text-xs lg:text-sm text-gray-500 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
