import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Phone, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL_SERVICE_ID = "etsaatoursec@gmail.com";
const EMAIL_TEMPLATE_ID = "template_m706q9b";
const EMAIL_PUBLIC_KEY = "KtDHIKy3YrYFuVbb-";

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const phoneNumber = "+593 96 190 6731";
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const templateParams = {
      from_name: formData.get('name'),
      from_email: formData.get('email'),
      message: formData.get('message'),
      to_email: 'etsaatoursec@gmail.com'
    };

    try {
      // Nota: Reemplaza con tus credenciales de EmailJS
      await emailjs.send(
        EMAIL_SERVICE_ID, 
        EMAIL_TEMPLATE_ID, 
        templateParams,
        EMAIL_PUBLIC_KEY
      );
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Error al enviar mensaje. Por favor intenta de nuevo.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-3xl font-black text-gray-900">Contáctanos</h3>
                  <p className="text-gray-500 font-medium">Estamos listos para tu próxima aventura.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              {isSent ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">¡Mensaje Enviado!</h4>
                  <p className="text-gray-500">Nos contactaremos contigo pronto.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Nombre Completo</label>
                    <input 
                      name="name"
                      type="text" 
                      required
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#F27D26]/20"
                      placeholder="Tu nombre"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Correo Electrónico</label>
                    <input 
                      name="email"
                      type="email" 
                      required
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#F27D26]/20"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Mensaje</label>
                    <textarea 
                      name="message"
                      required
                      rows={4}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#F27D26]/20 resize-none"
                      placeholder="¿En qué podemos ayudarte?"
                    />
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={isSending}
                      className="w-full bg-[#F27D26] text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:bg-[#d66a1d] transition-all disabled:opacity-50"
                    >
                      {isSending ? 'Enviando...' : <>Enviar Mensaje <Send className="w-5 h-5" /></>}
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#F27D26]" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400">Llámanos o escríbenos</p>
                  <p className="text-lg font-black text-gray-900">{phoneNumber}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
