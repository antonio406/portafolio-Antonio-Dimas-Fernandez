import { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Pantalla de carga tipo Nike App al cambiar de sección o al cargar la página
  useEffect(() => {
    setIsLoading(true);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setIsMenuOpen(false);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 750);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Auto-ocultar/mostrar encabezado al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 20) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsHeaderVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsHeaderVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Lock body scroll when overlay menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const menuItems = [
    { number: '01', path: '/', label: 'Inicio', subtitle: 'Página principal & bienvenida' },
    { number: '02', path: '/about', label: 'Sobre Mí', subtitle: 'Perfil, trayectoria y habilidades' },
    { number: '03', path: '/projects', label: 'Proyectos', subtitle: 'Trabajos recientes y soporte técnico' },
    { number: '04', path: '/contact', label: 'Contacto', subtitle: 'Hablemos sobre tu próxima idea' }
  ];

  // Framer Motion Variants for Overlay & Staggered Items
  const menuOverlayVariants = {
    closed: {
      opacity: 0,
      scale: 0.96,
      y: '-100%',
      transition: {
        duration: 0.4,
        ease: 'easeInOut' as const
      }
    },
    open: {
      opacity: 1,
      scale: 1,
      y: '0%',
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const
      }
    }
  };

  const listContainerVariants = {
    open: {
      transition: { staggerChildren: 0.08, delayChildren: 0.2 }
    },
    closed: {
      transition: { staggerChildren: 0.04, staggerDirection: -1 }
    }
  };

  const itemVariants = {
    open: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.4,
        ease: 'easeOut' as const
      }
    },
    closed: {
      y: 40,
      opacity: 0,
      filter: 'blur(10px)',
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#081510] via-[#0f2c1f] to-[#06120c] text-white relative">
      {/* Pantalla de Carga Tipo Nike App con el Logo AD Parpadeando */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="nike-loader"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              scale: 1.05,
              filter: 'blur(10px)',
              transition: { duration: 0.45, ease: 'easeOut' as const }
            }}
            className="fixed inset-0 z-[100] bg-[#06120c] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Destello ambient de fondo */}
            <motion.div 
              animate={{
                scale: [1, 1.35, 1],
                opacity: [0.2, 0.45, 0.2]
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: 'easeInOut' as const
              }}
              className="absolute w-80 h-80 bg-[#4cd137]/30 rounded-full filter blur-[90px] pointer-events-none"
            />

            {/* Logo AD con palpitar/parpadeo fluido estilo Nike App */}
            <motion.div
              animate={{
                scale: [0.94, 1.08, 0.94],
                opacity: [0.65, 1, 0.65]
              }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                ease: 'easeInOut' as const
              }}
              className="relative flex items-center justify-center p-5 rounded-3xl bg-[#0e2c1f] border border-[#73f0a5]/50 shadow-[0_0_50px_rgba(76,209,55,0.4)]"
            >
              <svg 
                className="w-16 h-16 sm:w-20 sm:h-20" 
                viewBox="0 0 40 40" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="adNikeLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4cd137" />
                    <stop offset="50%" stopColor="#73f0a5" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>
                <path 
                  d="M 9 30 L 18 10 L 24 22" 
                  stroke="url(#adNikeLogoGrad)" 
                  strokeWidth="3.2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                <path 
                  d="M 13 22 H 22" 
                  stroke="url(#adNikeLogoGrad)" 
                  strokeWidth="2.8" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M 21 10 H 27 C 34 10 34 30 25 30 H 19" 
                  stroke="url(#adNikeLogoGrad)" 
                  strokeWidth="3.2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#4cd137] animate-ping ring-4 ring-[#081510]"></span>
            </motion.div>

            {/* Línea minimalista de progreso */}
            <div className="mt-10 w-32 h-1 bg-[#1e4f35] rounded-full overflow-hidden relative">
              <motion.div
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: 'easeInOut' as const
                }}
                className="w-16 h-full bg-gradient-to-r from-[#4cd137] to-[#73f0a5] rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Minimalista Transparente con Auto-ocultado al bajar scroll */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-12 md:px-16 py-6 bg-transparent transition-all duration-500 ease-in-out pointer-events-none ${
          isHeaderVisible || isMenuOpen 
            ? 'translate-y-0 opacity-100' 
            : '-translate-y-full opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
          
          {/* Logo Isotipo AD Únicamente (Textos removidos según instrucción) */}
          <Link 
            to="/" 
            className="group relative z-50 flex items-center" 
            aria-label="Inicio - Antonio Dimas"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="relative flex items-center justify-center p-2.5 sm:p-3 rounded-2xl bg-[#0e2c1f]/90 border border-[#73f0a5]/40 group-hover:border-[#4cd137] shadow-xl shadow-[#4cd137]/20 group-hover:shadow-emerald-500/40 transform group-hover:scale-110 transition-all duration-300">
              <svg 
                className="w-8 h-8 sm:w-9 sm:h-9 transform group-hover:rotate-6 transition-transform duration-300" 
                viewBox="0 0 40 40" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="adLogoHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4cd137" />
                    <stop offset="50%" stopColor="#73f0a5" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>
                <path 
                  d="M 9 30 L 18 10 L 24 22" 
                  stroke="url(#adLogoHeaderGrad)" 
                  strokeWidth="3.2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                <path 
                  d="M 13 22 H 22" 
                  stroke="url(#adLogoHeaderGrad)" 
                  strokeWidth="2.8" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M 21 10 H 27 C 34 10 34 30 25 30 H 19" 
                  stroke="url(#adLogoHeaderGrad)" 
                  strokeWidth="3.2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#4cd137] animate-pulse ring-2 ring-[#081510]"></span>
            </div>
          </Link>

          {/* Botoncito con Rayas a 60 Grados */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir Menú de Navegación"
            className="relative z-50 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0e2c1f]/90 border border-[#73f0a5]/40 hover:border-[#4cd137] shadow-xl shadow-[#4cd137]/15 hover:shadow-[#4cd137]/35 transform hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            <svg 
              className="w-7 h-7 transition-transform duration-500 ease-out" 
              viewBox="0 0 24 24" 
              fill="none"
            >
              {/* Grupo con rotación a 60 grados para las rayas inclinadas */}
              <g 
                transform={isMenuOpen ? "rotate(90 12 12)" : "rotate(60 12 12)"} 
                className="transition-transform duration-500 ease-in-out"
              >
                {isMenuOpen ? (
                  <>
                    <line x1="5" y1="5" x2="19" y2="19" stroke="#73f0a5" strokeWidth="2.8" strokeLinecap="round" />
                    <line x1="19" y1="5" x2="5" y2="19" stroke="#73f0a5" strokeWidth="2.8" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <line x1="3.5" y1="6" x2="20.5" y2="6" stroke="#73f0a5" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="3.5" y1="12" x2="20.5" y2="12" stroke="#4cd137" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="3.5" y1="18" x2="20.5" y2="18" stroke="#73f0a5" strokeWidth="2.5" strokeLinecap="round" />
                  </>
                )}
              </g>
            </svg>
          </button>

        </div>
      </header>

      {/* Menú Fullscreen / Overlay "Fuera de este mundo" */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="menu-overlay"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuOverlayVariants}
            className="fixed inset-0 z-40 bg-gradient-to-br from-[#081510] via-[#0f2c1f] to-[#06120c] backdrop-blur-3xl flex flex-col justify-between px-6 sm:px-12 md:px-20 pt-28 pb-10 overflow-hidden"
          >
            {/* Destellos ambient metálicos en segundo plano */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#4cd137]/15 rounded-full filter blur-[120px] pointer-events-none animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-[#73f0a5]/10 rounded-full filter blur-[140px] pointer-events-none"></div>

            {/* Encabezado del menú modal */}
            <div className="max-w-6xl mx-auto w-full flex-grow flex flex-col justify-center">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-xs sm:text-sm font-mono tracking-[0.3em] text-[#73f0a5] uppercase mb-8 flex items-center gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-[#4cd137] animate-ping" />
                Navegación Principal
              </motion.p>

              {/* Lista de enlaces animados */}
              <motion.ul
                variants={listContainerVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="space-y-4 sm:space-y-6"
              >
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.li key={item.path} variants={itemVariants}>
                      <Link
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-2.5 sm:py-3 transition-colors"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-8">
                          <span className="text-sm sm:text-base md:text-lg font-mono font-bold text-[#73f0a5]/60 group-hover:text-[#4cd137] transition-colors">
                            {item.number}.
                          </span>
                          <span 
                            className={`text-3xl sm:text-5xl md:text-7xl font-black tracking-tight transition-all duration-300 ${
                              isActive 
                                ? 'bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(76,209,55,0.4)]'
                                : 'text-white/90 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#4cd137] group-hover:via-[#73f0a5] group-hover:to-emerald-200 group-hover:bg-clip-text group-hover:translate-x-3'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>

                        <span className="text-xs sm:text-sm font-medium text-emerald-200/60 group-hover:text-white mt-1 sm:mt-0 transition-colors pl-8 sm:pl-0">
                          {item.subtitle}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>

            {/* Footer del Overlay con información y contacto */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="max-w-6xl mx-auto w-full pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-emerald-100/80 font-semibold"
            >
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4cd137] animate-pulse" />
                <span>Disponible para proyectos Full Stack</span>
              </div>
              <div className="flex items-center gap-3">
                <a 
                  href="https://github.com/antonio406/portafolio-Antonio-Dimas-Fernandez" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="GitHub de Antonio Dimas"
                  className="flex items-center gap-2 text-[#73f0a5] hover:text-white font-extrabold transition-all bg-[#0e231a] px-3.5 py-2 rounded-xl border border-[#1e4f35] hover:border-[#4cd137] hover:scale-105"
                >
                  <FaGithub className="w-4 h-4 text-[#4cd137]" />
                  <span>GitHub</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/antonio-dimas-fernandez-05b9472a6/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="LinkedIn de Antonio Dimas"
                  className="flex items-center gap-2 text-[#73f0a5] hover:text-white font-extrabold transition-all bg-[#0e231a] px-3.5 py-2 rounded-xl border border-[#1e4f35] hover:border-[#4cd137] hover:scale-105"
                >
                  <FaLinkedin className="w-4 h-4 text-[#4cd137]" />
                  <span>LinkedIn</span>
                </a>
                <a 
                  href="mailto:dimasantonio022@gmail.com" 
                  className="hidden md:flex items-center gap-1.5 text-[#73f0a5] hover:text-white font-extrabold transition-colors bg-[#0e231a] px-3.5 py-2 rounded-xl border border-[#1e4f35]"
                >
                  📧 dimasantonio022@gmail.com
                </a>
              </div>
              <span className="text-emerald-200/60">Estado de México, México</span>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content con Padding Top para permitir flotación del Header */}
      <main className="flex-grow pt-20 sm:pt-24">
        {children}
      </main>
      
      <footer className="bg-[#050e0a] border-t border-[#1e4f35]/90 relative overflow-hidden">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-emerald-100/90 text-sm">
            <p className="font-medium">© {new Date().getFullYear()} Antonio Dimas. Todos los derechos reservados.</p>
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com/antonio406/portafolio-Antonio-Dimas-Fernandez" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-xl bg-[#0e231a] border border-[#1e4f35] text-[#73f0a5] hover:text-white hover:border-[#4cd137] hover:scale-110 transition-all"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/antonio-dimas-fernandez-05b9472a6/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-xl bg-[#0e231a] border border-[#1e4f35] text-[#73f0a5] hover:text-white hover:border-[#4cd137] hover:scale-110 transition-all"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <p className="flex items-center gap-2 text-xs font-bold text-[#73f0a5] bg-[#0e231a] px-3 py-1.5 rounded-full border border-[#1e4f35]">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#4cd137] animate-pulse"></span>
                Estado de México, México
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;