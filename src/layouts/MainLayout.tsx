import { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [location.pathname]);

  const menuItems = [
    { path: '/', label: 'Inicio' },
    { path: '/about', label: 'Sobre Mí' },
    { path: '/projects', label: 'Proyectos' },
    { path: '/contact', label: 'Contacto' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#081510] text-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#081510]/90 backdrop-blur-xl border-b border-[#1e4f35]/80 shadow-2xl shadow-[#020a06]/90">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Nombre */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 group relative">
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-sky-300 transition-colors">
                  Antonio Dimas<span className="text-[#4cd137] animate-pulse">.</span>
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#4cd137] to-sky-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
            
            {/* Menú Desktop */}
            <div className="hidden sm:flex sm:items-center sm:space-x-3">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative overflow-hidden px-4 py-2 rounded-xl text-sm transition-all duration-300
                            ${location.pathname === item.path 
                              ? 'text-white bg-gradient-to-r from-grass-600/80 via-grass-500/90 to-sky-500/80 metallic-dual-border font-extrabold shadow-lg shadow-grass-500/20' 
                              : 'text-emerald-100/90 hover:text-white hover:bg-[#123023]/80 border border-transparent hover:border-[#1e4f35] font-semibold'
                            }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Botón Menú Móvil */}
            <div className="flex items-center sm:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl text-white hover:bg-[#123023] border border-[#1e4f35]"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={isMenuOpen 
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>
        </nav>
        {/* Menú Móvil */}
        <div className={`sm:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
          <div className="px-3 pt-2 pb-4 space-y-2 bg-[#0e231a] border-b border-[#1e4f35] shadow-2xl">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2.5 rounded-xl text-base font-bold transition-all duration-200
                          ${location.pathname === item.path 
                            ? 'text-white bg-gradient-to-r from-grass-600 via-grass-500 to-sky-500 metallic-dual-border' 
                            : 'text-emerald-100 hover:text-sky-300 hover:bg-[#123023]'
                          }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Espaciador para el header fijo */}
      <div className="h-16"></div>
      
      <main className="flex-grow">
        {children}
      </main>
      
      <footer className="bg-[#050e0a] border-t border-[#1e4f35]/90 relative overflow-hidden">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-emerald-100/90 text-sm">
            <p className="font-medium">© {new Date().getFullYear()} Antonio Dimas. Todos los derechos reservados.</p>
            <p className="flex items-center gap-2 text-xs font-bold text-sky-300 bg-[#0e231a] px-3 py-1.5 rounded-full border border-[#1e4f35]">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#4cd137] animate-pulse"></span>
              Estado de México, México
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;