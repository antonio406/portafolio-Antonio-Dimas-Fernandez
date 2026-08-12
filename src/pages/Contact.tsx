import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.current) {
      setErrorMessage('Error en el formulario');
      return;
    }
    
    try {
      setStatus('sending');
      setErrorMessage('');
      
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
      );

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Error al enviar el mensaje');
      
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pb-16 px-6 relative overflow-hidden text-white"
    >
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-grass-400/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl tracking-tight font-black sm:text-5xl md:text-6xl text-white"
          >
            Contacto<span className="text-[#4cd137] animate-pulse">.</span>
          </motion.h1>
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 space-y-4"
          >
            <p className="text-xl text-[#73f0a5] font-extrabold">
              ¿Tienes alguna pregunta o propuesta? ¡Hablemos!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-emerald-100 text-sm sm:text-base font-semibold">
              <p className="flex items-center gap-2 bg-[#0e231a] px-4 py-2 rounded-xl border border-[#1e4f35]">
                📱 Teléfono: <a href="tel:5613769390" className="text-[#73f0a5] hover:text-white font-extrabold transition-colors">5613769390</a>
              </p>
              <p className="flex items-center gap-2 bg-[#0e231a] px-4 py-2 rounded-xl border border-[#1e4f35]">
                📧 Email: <a href="mailto:dimasantonio022@gmail.com" className="text-[#73f0a5] hover:text-white font-extrabold transition-colors">dimasantonio022@gmail.com</a>
              </p>
              <a 
                href="https://github.com/antonio406/portafolio-Antonio-Dimas-Fernandez" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 bg-[#0e231a] px-4 py-2 rounded-xl border border-[#1e4f35] hover:border-[#4cd137] text-[#73f0a5] hover:text-white font-extrabold transition-all hover:scale-105"
              >
                <FaGithub className="w-5 h-5 text-[#4cd137]" /> GitHub
              </a>
              <a 
                href="https://www.linkedin.com/in/antonio-dimas-fernandez-05b9472a6/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 bg-[#0e231a] px-4 py-2 rounded-xl border border-[#1e4f35] hover:border-[#4cd137] text-[#73f0a5] hover:text-white font-extrabold transition-all hover:scale-105"
              >
                <FaLinkedin className="w-5 h-5 text-[#4cd137]" /> LinkedIn
              </a>
              <p className="flex items-center gap-2 text-emerald-100 bg-[#0e231a] px-4 py-2 rounded-xl border border-[#1e4f35]">
                📍 Ubicación: <span className="text-white font-black">Estado de México, México</span>
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-lg mx-auto bg-[#0e231a]/85 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl metallic-dual-border"
        >
          <form ref={form} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-extrabold text-white mb-2">
                Nombre
              </label>
              <div>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full sm:text-sm border border-[#1e4f35] rounded-2xl bg-[#081811] 
                           placeholder-emerald-200/50 text-white p-4 focus:outline-none 
                           focus:ring-2 focus:ring-[#4cd137] focus:border-transparent transition-all"
                  placeholder="Tu nombre"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-extrabold text-white mb-2">
                Email
              </label>
              <div>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full sm:text-sm border border-[#1e4f35] rounded-2xl bg-[#081811] 
                           placeholder-emerald-200/50 text-white p-4 focus:outline-none 
                           focus:ring-2 focus:ring-[#4cd137] focus:border-transparent transition-all"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-extrabold text-white mb-2">
                Mensaje
              </label>
              <div>
                <textarea
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full sm:text-sm border border-[#1e4f35] rounded-2xl bg-[#081811] 
                           placeholder-emerald-200/50 text-white p-4 focus:outline-none 
                           focus:ring-2 focus:ring-[#4cd137] focus:border-transparent transition-all resize-none"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border border-transparent 
                         text-base font-black rounded-2xl shadow-xl shadow-grass-500/30 text-white 
                         bg-gradient-to-r from-grass-600 via-grass-500 to-emerald-500 hover:from-grass-500 hover:to-emerald-400 
                         metallic-dual-border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4cd137] 
                         disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 transition-all duration-200"
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </div>

            {/* Mensajes de estado */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-[#52c41a]/20 metallic-dual-border rounded-2xl text-[#73f0a5] font-extrabold text-center text-sm"
              >
                ¡Mensaje enviado correctamente!
              </motion.div>
            )}
            
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 font-extrabold text-center text-sm"
              >
                {errorMessage || 'Error al enviar el mensaje. Por favor, intenta nuevamente.'}
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;