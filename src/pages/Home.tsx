import { motion } from 'framer-motion';
import { Player } from '@lottiefiles/react-lottie-player';
import { Link } from 'react-router-dom';
import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaPhp, 
  FaHtml5, FaCss3Alt, FaJs, FaDatabase 
} from 'react-icons/fa';
import { 
  SiTypescript, SiMongodb, SiPostgresql, 
  SiMysql, SiSpringboot, SiFlask
} from 'react-icons/si';

const Home = () => {
  const technologies = [
    { icon: FaHtml5, name: 'HTML5', color: 'text-orange-500' },
    { icon: FaCss3Alt, name: 'CSS3', color: 'text-sky-500' },
    { icon: FaJs, name: 'JavaScript', color: 'text-amber-500' },
    { icon: FaReact, name: 'React', color: 'text-sky-500' },
    { icon: FaNodeJs, name: 'Node.js', color: 'text-grass-600' },
    { icon: FaPython, name: 'Python', color: 'text-sky-600' },
    { icon: FaJava, name: 'Java', color: 'text-red-500' },
    { icon: FaPhp, name: 'PHP', color: 'text-purple-600' },
    { icon: SiTypescript, name: 'TypeScript', color: 'text-sky-600' },
    { icon: SiMongodb, name: 'MongoDB', color: 'text-grass-600' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: 'text-sky-600' },
    { icon: SiMysql, name: 'MySQL', color: 'text-orange-500' },
    { icon: SiSpringboot, name: 'Spring Boot', color: 'text-grass-600' },
    { icon: SiFlask, name: 'Flask', color: 'text-slate-600' },
    { icon: FaDatabase, name: 'SQL Server', color: 'text-red-600' }
  ];
  return (
   <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="min-h-[calc(100vh-4rem)] py-16 px-4 sm:px-6 md:px-6 
              bg-gradient-to-br from-[#081510] via-[#0f2c1f] to-[#06120c] relative overflow-hidden text-white"
  >
    {/* Decorative metallic background glows */}
    <div className="absolute top-1/4 left-10 w-96 h-96 bg-grass-400/20 rounded-full filter blur-3xl pointer-events-none"></div>
    <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-sky-400/20 rounded-full filter blur-3xl pointer-events-none"></div>

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Columna izquierda: Texto */}
        <div className="text-center md:text-left">
          {/* Badge metálico de estado */}
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0e231a] metallic-dual-border mb-6"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#4cd137] animate-pulse"></span>
            <span className="text-xs sm:text-sm font-bold text-emerald-100">
              Desarrollador Full Stack • Estado de México
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight"
          >
            <span className="block bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-sky-300 bg-clip-text text-transparent">
              ¡Hola! 👋
            </span>
            <span className="block mt-2 text-white">Soy Antonio</span>
          </motion.h1>

          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-4 text-lg sm:text-xl md:text-2xl text-sky-300 font-extrabold"
          >
            Ingeniero de Software & Desarrollador Web
          </motion.p>

          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-4 text-base sm:text-lg text-emerald-100/90 max-w-xl font-medium leading-relaxed"
          >
            Con 3 años de experiencia empresarial en desarrollo de software full stack. Especializado en crear aplicaciones escalables, responsivas y de alto rendimiento.
          </motion.p>

          {/* Botones de acción metálicos dual-tone */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row gap-5 justify-center md:justify-start"
          >
            <Link
              to="/contact"
              className="px-8 py-4 rounded-xl font-black text-white 
                       bg-gradient-to-r from-grass-600 via-grass-500 to-emerald-400 
                       hover:from-grass-500 hover:to-emerald-300 metallic-dual-border 
                       shadow-xl shadow-grass-500/30 transform hover:-translate-y-1 
                       transition-all duration-300 text-center"
            >
              Contáctame
            </Link>
            <Link
              to="/projects"
              className="px-8 py-4 rounded-xl font-black text-white 
                       bg-gradient-to-r from-sky-600 via-sky-500 to-sky-400 
                       hover:from-sky-500 hover:to-sky-300 metallic-dual-border-sky 
                       shadow-xl shadow-sky-500/30 transform hover:-translate-y-1 
                       transition-all duration-300 text-center"
            >
              Ver Proyectos
            </Link>
          </motion.div>
        </div>

        {/* Columna derecha: Animación e íconos con bolita metálica a la altura exacta */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full flex justify-center items-center"
        >
          {/* Bolita de luz azul/esmeralda directamente detrás de la computadora */}
          <div className="absolute w-72 h-72 sm:w-[26rem] sm:h-[26rem] bg-gradient-to-tr from-sky-400/40 via-[#4cd137]/30 to-emerald-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] h-[320px] sm:h-[420px] md:h-[460px] relative z-10 flex items-center justify-center">
            <Player
              autoplay
              loop
              src="https://assets8.lottiefiles.com/packages/lf20_w51pcehl.json"
              className="w-full h-full"
            />

            {/* Íconos flotantes orbitales */}
            {technologies.slice(0, 8).map((tech, index) => (
              <motion.div
                key={tech.name}
                className={`${tech.color} absolute filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] bg-[#081510]/80 backdrop-blur-md p-2.5 rounded-xl border border-white/20`}
                initial={{ scale: 0 }}
                animate={{
                  scale: [1, 1.15, 1],
                  x: Math.cos(index * (Math.PI / 4)) * (window.innerWidth < 640 ? 125 : 210),
                  y: Math.sin(index * (Math.PI / 4)) * (window.innerWidth < 640 ? 125 : 210),
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: index * 0.2,
                }}
                style={{
                  left: '46%',
                  top: '42%',
                }}
              >
                <tech.icon className="w-6 sm:w-8 h-6 sm:h-8" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </motion.div>
  );
};

export default Home;