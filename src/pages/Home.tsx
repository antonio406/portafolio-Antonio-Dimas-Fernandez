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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { 
    y: 40, 
    opacity: 0, 
    filter: 'blur(12px)',
    scale: 0.96
  },
  visible: { 
    y: 0, 
    opacity: 1, 
    filter: 'blur(0px)',
    scale: 1,
    transition: { 
      type: "spring" as const, 
      stiffness: 90, 
      damping: 14 
    }
  }
};

const badgeVariants = {
  hidden: { y: -30, opacity: 0, scale: 0.75, filter: 'blur(8px)' },
  visible: { 
    y: 0, 
    opacity: 1, 
    scale: 1,
    filter: 'blur(0px)',
    transition: { 
      type: "spring" as const, 
      stiffness: 120, 
      damping: 12 
    }
  }
};

const imageVariants = {
  hidden: { scale: 0.75, opacity: 0, filter: 'blur(20px)', rotateY: -15 },
  visible: { 
    scale: 1, 
    opacity: 1, 
    filter: 'blur(0px)',
    rotateY: 0,
    transition: { 
      type: "spring" as const, 
      stiffness: 70, 
      damping: 15,
      delay: 0.25
    }
  }
};

const Home = () => {
  const technologies = [
    { icon: FaHtml5, name: 'HTML5', color: 'text-orange-500' },
    { icon: FaCss3Alt, name: 'CSS3', color: 'text-emerald-400' },
    { icon: FaJs, name: 'JavaScript', color: 'text-amber-500' },
    { icon: FaReact, name: 'React', color: 'text-emerald-400' },
    { icon: FaNodeJs, name: 'Node.js', color: 'text-grass-600' },
    { icon: FaPython, name: 'Python', color: 'text-emerald-500' },
    { icon: FaJava, name: 'Java', color: 'text-red-500' },
    { icon: FaPhp, name: 'PHP', color: 'text-purple-600' },
    { icon: SiTypescript, name: 'TypeScript', color: 'text-emerald-400' },
    { icon: SiMongodb, name: 'MongoDB', color: 'text-grass-600' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: 'text-emerald-500' },
    { icon: SiMysql, name: 'MySQL', color: 'text-orange-500' },
    { icon: SiSpringboot, name: 'Spring Boot', color: 'text-grass-600' },
    { icon: SiFlask, name: 'Flask', color: 'text-slate-600' },
    { icon: FaDatabase, name: 'SQL Server', color: 'text-red-600' }
  ];

  return (
   <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="min-h-[calc(100vh-7rem)] flex items-center justify-center py-6 px-4 sm:px-6 lg:px-8 relative overflow-hidden text-white"
  >
    {/* Resplandores esféricos ambient de fondo */}
    <div className="absolute top-1/4 left-10 w-96 h-96 bg-grass-400/20 rounded-full filter blur-3xl pointer-events-none"></div>
    <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-emerald-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

    <div className="max-w-7xl mx-auto relative z-10 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Columna izquierda: Texto y presentación */}
        <div className="text-center md:text-left">
          {/* Badge metálico de estado */}
          <motion.div
            variants={badgeVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0e231a] metallic-dual-border mb-6 shadow-lg shadow-grass-500/10"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#4cd137] animate-pulse"></span>
            <span className="text-xs sm:text-sm font-bold text-emerald-100">
              Desarrollador Full Stack • Estado de México
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight"
          >
            <span className="block bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(76,209,55,0.25)]">
              ¡Hola! 👋
            </span>
            <span className="block mt-2 text-white drop-shadow-md">Soy Antonio</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-base sm:text-lg md:text-xl text-[#73f0a5] font-extrabold"
          >
            Sistemas Empresariales • Automatización • Integración de IA (Gemini)
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-base sm:text-lg text-emerald-100/90 max-w-xl font-medium leading-relaxed"
          >
            Más de 4 años de experiencia en desarrollo y mantenimiento de sistemas empresariales para los sectores asegurador, farmacéutico y comercial. Especializado en desarrollo Full Stack, APIs REST, ERPs e Inteligencia Artificial.
          </motion.p>

          {/* Botones de acción metálicos dual-tone */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row gap-5 justify-center md:justify-start"
          >
            <motion.div whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="block px-8 py-4 rounded-xl font-black text-white 
                         bg-gradient-to-r from-grass-600 via-grass-500 to-emerald-400 
                         hover:from-grass-500 hover:to-emerald-300 metallic-dual-border 
                         shadow-xl shadow-grass-500/30 transition-all duration-300 text-center"
              >
                Contáctame
              </Link>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/projects"
                className="block px-8 py-4 rounded-xl font-black text-white 
                         bg-gradient-to-r from-emerald-700 via-grass-600 to-emerald-500 
                         hover:from-emerald-600 hover:to-grass-500 metallic-dual-border 
                         shadow-xl shadow-grass-500/30 transition-all duration-300 text-center"
              >
                Ver Proyectos
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Columna derecha: Animación 3D e íconos flotantes */}
        <motion.div
          variants={imageVariants}
          className="relative w-full flex justify-center items-center"
        >
          {/* Luz esmeralda sutil de fondo detrás de la computadora */}
          <div className="absolute w-72 h-72 sm:w-[26rem] sm:h-[26rem] bg-gradient-to-tr from-emerald-500/20 via-[#4cd137]/20 to-grass-500/15 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] h-[320px] sm:h-[420px] md:h-[460px] relative z-10 flex items-center justify-center">
            <Player
              autoplay
              loop
              src="https://assets8.lottiefiles.com/packages/lf20_w51pcehl.json"
              className="w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            />

            {/* Íconos flotantes orbitales animados */}
            {technologies.slice(0, 8).map((tech, index) => (
              <motion.div
                key={tech.name}
                className={`${tech.color} absolute filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)] bg-[#081510]/85 backdrop-blur-md p-2.5 rounded-2xl border border-[#73f0a5]/30 hover:border-[#4cd137] hover:scale-125 transition-all duration-300`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [1, 1.18, 1],
                  opacity: 1,
                  x: Math.cos(index * (Math.PI / 4)) * (window.innerWidth < 640 ? 125 : 210),
                  y: Math.sin(index * (Math.PI / 4)) * (window.innerWidth < 640 ? 125 : 210),
                }}
                transition={{
                  scale: {
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse" as const,
                    delay: index * 0.2,
                    ease: "easeInOut" as const
                  },
                  x: { duration: 0.7, delay: 0.35 + index * 0.06, type: "spring" as const, stiffness: 90 },
                  y: { duration: 0.7, delay: 0.35 + index * 0.06, type: "spring" as const, stiffness: 90 },
                  opacity: { duration: 0.4, delay: 0.35 + index * 0.06 }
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