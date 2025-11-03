import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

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
      className="min-h-screen py-16 px-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 
                 dark:from-gray-900 dark:via-gray-950 dark:to-black text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl tracking-tight font-extrabold text-gray-100 sm:text-5xl md:text-6xl"
          >
            Contacto
          </motion.h1>
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-3 space-y-4"
          >
            <p className="text-xl text-gray-300">
              ¿Tienes alguna pregunta? ¡Contáctame!
            </p>
            <div className="flex flex-col space-y-2 text-gray-300">
              <p>📱 Teléfono: <a href="tel:5613769390" className="text-primary hover:text-primary/80 transition-colors">5613769390</a></p>
              <p>📧 Email: <a href="mailto:dimasantonio022@gmail.com" className="text-primary hover:text-primary/80 transition-colors">dimasantonio022@gmail.com</a></p>
              <p>📍 Ubicación: Av. Bosque Almez 217, Col. El dorado, León de los Aldama, Guanajuato, C.P. 37590, México</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-lg mx-auto bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-xl"
        >
          <form ref={form} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-200">
                Nombre
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm 
                           border-gray-600 rounded-md bg-white/10 
                           placeholder-gray-400 text-white p-3"
                  placeholder="Tu nombre"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200">
                Email
              </label>
              <div className="mt-1">
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm 
                           border-gray-600 rounded-md bg-white/10 
                           placeholder-gray-400 text-white p-3"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-200">
                Mensaje
              </label>
              <div className="mt-1">
                <textarea
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm 
                           border-gray-600 rounded-md bg-white/10 
                           placeholder-gray-400 text-white p-3 resize-none"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center px-6 py-3 border border-transparent 
                         text-base font-medium rounded-md shadow-sm text-white 
                         bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 
                         focus:ring-offset-2 focus:ring-primary disabled:opacity-50
                         disabled:cursor-not-allowed transition-all duration-200"
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </div>

            {/* Mensajes de estado */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-500/20 border border-green-500/50 rounded-md text-green-200 text-center"
              >
                ¡Mensaje enviado correctamente!
              </motion.div>
            )}
            
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/20 border border-red-500/50 rounded-md text-red-200 text-center"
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