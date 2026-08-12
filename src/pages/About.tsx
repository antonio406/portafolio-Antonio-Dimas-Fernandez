import { motion } from 'framer-motion';
import { FaBrain, FaUsers, FaPuzzlePiece, FaComments, FaClock, FaSync } from 'react-icons/fa';

const getSkillIcon = (skillName: string) => {
  const iconClassName = "w-8 h-8 text-[#4cd137]";
  switch (skillName) {
    case "Capacidad de aprendizaje rápido":
      return <FaBrain className={iconClassName} />;
    case "Trabajo en equipo":
      return <FaUsers className={iconClassName} />;
    case "Resolución de problemas":
      return <FaPuzzlePiece className={iconClassName} />;
    case "Comunicación":
      return <FaComments className={iconClassName} />;
    case "Gestión del tiempo":
      return <FaClock className={iconClassName} />;
    case "Adaptabilidad":
      return <FaSync className={iconClassName} />;
    default:
      return <FaBrain className={iconClassName} />;
  }
};

const About = () => {
  const personalInfo = {
    nombre: "Antonio Dimas Fernández",
    telefono: "5613769390",
    email: "dimasantonio022@gmail.com",
    ubicacion: "Estado de México, México",
    perfil: `Ingeniero de Software con más de 4 años de experiencia en el desarrollo y mantenimiento de sistemas empresariales para los sectores asegurador, farmacéutico y comercial. Especializado en desarrollo Full Stack, integración de APIs, automatización de procesos, ERP e Inteligencia Artificial (Gemini API). Experiencia liderando proyectos tecnológicos, administrando aplicaciones e infraestructura TI, optimizando bases de datos, brindando soporte de segundo nivel, capacitando usuarios y coordinando técnicamente a personal en formación.`
  };

  const experience = [
    {
      role: "Especialista en Transformación Digital",
      company: "Aracely Austria Agente de Seguros",
      period: "2025 – 2026",
      achievements: [
        "Lideré la evolución tecnológica del sistema interno de la empresa, desarrollando módulos para la gestión de pólizas, asegurados y conciliaciones financieras.",
        "Integré soluciones de Inteligencia Artificial (Gemini API) para automatizar procesos, incluyendo la clasificación inteligente de correos (Gmail API) y automatizaciones con Python y PHP.",
        "Administré la infraestructura tecnológica: servidor, bases de datos, respaldos automatizados, almacenamiento NAS, monitoreo de seguridad y soporte técnico de 2do nivel.",
        "Coordiné la documentación técnica, capacitación de usuarios, supervisión de becarios y participación en un sistema OCR para siniestros."
      ]
    },
    {
      role: "Programador Web",
      company: "Distribuidora de Bicicletas Benotto S.A. de C.V.",
      period: "2025",
      achievements: [
        "Desarrollé y mantuve funcionalidades del sitio web corporativo de Benotto sobre Yii (PHP).",
        "Desarrollé reportes y brindé mantenimiento al ERP corporativo realizando consultas complejas y análisis en SQL Server.",
        "Participé en la migración del ERP hacia Odoo, desarrollando módulos personalizados en Python y ejecutando pruebas funcionales.",
        "Normalicé información e implementé integraciones mediante APIs REST para la sincronización de datos entre el ERP heredado y Odoo."
      ]
    },
    {
      role: "Desarrollador Web (Full Stack)",
      company: "Comercializadora de Productos Institucionales S.A. de C.V.",
      period: "2023 – 2025",
      achievements: [
        "Evolución de un ERP farmacéutico, desarrollando nuevas funcionalidades en módulos de licitaciones, inventario, compras, embarques y almacén (PHP, JS, HTML, PostgreSQL).",
        "Desarrollé un módulo completo de documentación, desde levantamiento de requerimientos y mockups hasta implementación y capacitación a usuarios.",
        "Elaboré documentación técnica, ejecuté pruebas funcionales/no funcionales y optimicé consultas SQL complejas.",
        "Trabajé bajo metodología Kanban resolviendo incidencias técnicas en tiempo real para garantizar la continuidad operativa."
      ]
    },
    {
      role: "Desarrollador Web (Prácticas Profesionales)",
      company: "DITEC (Proyecto para Quálitas)",
      period: "2022 – 2023",
      achievements: [
        "Desarrollé de forma integral una plataforma web para la gestión y recuperación de autopartes en siniestros para Quálitas.",
        "Diseñé e implementé una arquitectura Full Stack con React, Node.js (Express), MySQL y APIs REST con autenticación JWT.",
        "Participé en capacitación empresarial en React, Angular, Spring Boot, arquitectura de microservicios y contenedores con Kubernetes."
      ]
    }
  ];

  const education = [
    {
      degree: "Ing. En Desarrollo y Gestión de Software",
      institution: "Universidad Tecnológica Fidel Velázquez",
      period: "2023 - 2025"
    },
    {
      degree: "Técnico Superior Universitario en Tecnologías de la Información",
      institution: "Universidad Tecnológica Fidel Velázquez",
      period: "2021 - 2023"
    }
  ];

  const technicalSkills = {
    "Lenguajes & Frameworks": [
      { name: 'JavaScript / TypeScript', experience: 'Avanzado', projects: 'React, Node.js, Express' },
      { name: 'PHP', experience: 'Avanzado', projects: 'Laravel, Yii, CodeIgniter' },
      { name: 'Python', experience: 'Avanzado', projects: 'Odoo, Flask, IA Gemini, Scripts' },
      { name: 'Java', experience: 'Intermedio-Avanzado', projects: 'Spring Boot, Sistemas Empresariales' },
      { name: 'SQL', experience: 'Avanzado', projects: 'PostgreSQL, SQL Server, MySQL' }
    ],
    "Especialidades & IA": [
      { name: 'Integración de IA (Gemini API)', experience: 'Avanzado', projects: 'Clasificación de correos, automatizaciones' },
      { name: 'Sistemas ERP & Odoo', experience: 'Avanzado', projects: 'Odoo Studio, Módulos custom, Migración ERP' },
      { name: 'APIs RESTful & JWT', experience: 'Avanzado', projects: 'Integración de sistemas e infraestructuras' },
      { name: 'Automatización & OCR', experience: 'Avanzado', projects: 'Procesamiento de siniestros y respaldos NAS' }
    ],
    "Bases de Datos & DevOps": [
      { name: 'PostgreSQL', experience: 'Avanzado', projects: 'ERP Farmacéutico y consultas complejas' },
      { name: 'SQL Server', experience: 'Avanzado', projects: 'ERP Corporativo Benotto y reportes' },
      { name: 'MySQL & MongoDB', experience: 'Avanzado', projects: 'Plataforma Quálitas y aplicaciones web' },
      { name: 'Git, GitHub & Postman', experience: 'Avanzado', projects: 'Control de versiones y pruebas de APIs' }
    ]
  };

  const softSkills = [
    { skill: "Capacidad de aprendizaje rápido", description: "Adaptación rápida a nuevas tecnologías y frameworks" },
    { skill: "Trabajo en equipo", description: "Colaboración efectiva en equipos multidisciplinarios" },
    { skill: "Resolución de problemas", description: "Enfoque analítico y metódico para resolver desafíos técnicos" },
    { skill: "Comunicación", description: "Habilidad para explicar conceptos técnicos de manera clara" },
    { skill: "Gestión del tiempo", description: "Organización eficiente de tareas y cumplimiento de plazos" },
    { skill: "Adaptabilidad", description: "Flexibilidad para adaptarse a cambios y nuevos requerimientos" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen relative overflow-hidden text-white"
    >
      {/* Glows de fondo metálicos */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-grass-400/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-emerald-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        {/* Header con Avatar */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center relative mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 overflow-hidden rounded-full border-4 border-[#4cd137] metallic-dual-border shadow-2xl shadow-grass-500/40"
          >
            <img
              src="https://avatars.githubusercontent.com/Antonio-1000"
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/150?text=AF';
              }}
            />
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl font-black text-white mb-4"
          >
            Sobre <span className="bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">Mí</span>
          </motion.h1>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center justify-center space-x-2 text-[#73f0a5]"
          >
            <span className="text-lg font-bold">Ingeniero de Software Full Stack</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#4cd137] animate-pulse"/>
          </motion.div>
        </motion.div>

        {/* Perfil Profesional */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-12 bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-black mb-6 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Perfil Profesional
          </h2>
          <p className="text-base md:text-lg text-emerald-100 leading-relaxed font-medium">
            {personalInfo.perfil}
          </p>
        </motion.section>

        {/* Experiencia Profesional */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mb-12 bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Experiencia Profesional (4+ Años)
          </h2>
          <div className="space-y-10">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="relative pl-6 md:pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 
                          before:w-1.5 before:bg-gradient-to-b before:from-[#4cd137] before:to-[#73f0a5] 
                          before:rounded-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <h3 className="text-xl md:text-2xl font-bold text-white">{exp.role}</h3>
                  <span className="px-3 py-1 text-xs font-black rounded-full bg-[#081811] text-[#73f0a5] border border-[#1e4f35] w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[#73f0a5] font-extrabold text-base md:text-lg mb-4">{exp.company}</p>
                <ul className="space-y-2 text-emerald-100/90 text-sm md:text-base font-medium">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#4cd137] font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Educación */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-12 bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Educación
          </h2>
          <div className="space-y-8">
            {education.map((edu) => (
              <motion.div
                key={edu.degree}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 
                          before:w-1.5 before:bg-gradient-to-b before:from-[#4cd137] before:to-[#73f0a5] 
                          before:rounded-full hover:translate-x-2 transition-transform duration-300"
              >
                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                <p className="text-[#73f0a5] font-extrabold mt-1">{edu.institution}</p>
                <p className="text-sm text-emerald-200/80 font-medium mt-1">{edu.period}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Habilidades Técnicas */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mb-12 bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {Object.entries(technicalSkills).map(([category, skills], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 + categoryIndex * 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-lg md:text-xl font-extrabold mb-4 text-white border-b border-[#1e4f35] pb-2">{category}</h3>
                <div className="space-y-4">
                  {skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                      className="p-4 rounded-2xl bg-[#081811]/90 border border-[#1e4f35] 
                                hover:border-[#4cd137] hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex flex-col space-y-2">
                        <div className="flex justify-between items-center">
                          <h4 className="text-base font-bold text-white">{skill.name}</h4>
                          <span className="px-2.5 py-0.5 text-xs font-black rounded-full 
                                         bg-gradient-to-r from-grass-600/40 to-emerald-600/40 text-[#73f0a5] border border-[#73f0a5]/40">
                            {skill.experience}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/80 font-medium">
                          {skill.projects}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Habilidades Blandas */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mb-12 bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Habilidades Blandas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.skill}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.04 }}
                className="p-6 rounded-2xl bg-[#081811]/90 border border-[#1e4f35] 
                          hover:border-[#73f0a5] shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#0e231a] metallic-dual-border flex items-center justify-center">
                    {getSkillIcon(skill.skill)}
                  </div>
                  <h3 className="text-lg font-bold text-white">{skill.skill}</h3>
                  <p className="text-emerald-200/80 text-sm font-medium">{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Ubicación */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <div className="flex items-center justify-center space-x-3 text-[#73f0a5]">
            <svg className="w-7 h-7 text-[#4cd137]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-xl font-extrabold text-white">{personalInfo.ubicacion}</span>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default About;