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
    ubicacion: "Estado de México, México",
    objetivo: `Busco unirme a una empresa que ofrezca oportunidades de desarrollo 
    profesional, donde pueda aprender y adquirir más conocimientos y experiencia 
    en el campo de sistemas de manera continua. Mi objetivo es contribuir al 
    crecimiento de la empresa a través de un desempeño excepcional y estar 
    dispuesto a aprender cualquier sistema o framework necesario para respaldar 
    sus metas y proyectos.`
  };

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
    "Desarrollo Web Frontend": [
      { name: 'HTML5', experience: 'Avanzado', projects: 'Múltiples sitios web responsivos' },
      { name: 'CSS3', experience: 'Avanzado', projects: 'Diseños personalizados y animaciones' },
      { name: 'JavaScript', experience: 'Avanzado', projects: 'Aplicaciones web interactivas' },
      { name: 'React', experience: 'Intermedio-Avanzado', projects: 'SPAs y aplicaciones dinámicas' },
      { name: 'Angular', experience: 'Intermedio', projects: 'Desarrollo de dashboards' }
    ],
    "Desarrollo Backend": [
      { name: 'Node.js', experience: 'Intermedio-Avanzado', projects: 'APIs RESTful' },
      { name: 'PHP', experience: 'Avanzado', projects: 'Sistemas de gestión y CMS' },
      { name: 'Python', experience: 'Intermedio', projects: 'Automatización y APIs' },
      { name: 'Java', experience: 'Intermedio', projects: 'Aplicaciones empresariales' },
      { name: 'Spring Boot', experience: 'Intermedio', projects: 'Microservicios y APIs' }
    ],
    "Bases de Datos": [
      { name: 'MongoDB', experience: 'Intermedio-Avanzado', projects: 'Aplicaciones NoSQL' },
      { name: 'PostgreSQL', experience: 'Avanzado', projects: 'Sistemas empresariales' },
      { name: 'MySQL', experience: 'Avanzado', projects: 'Aplicaciones web complejas' },
      { name: 'SQL Server', experience: 'Intermedio-Avanzado', projects: 'Sistemas empresariales' }
    ],
    "Herramientas y Otros": [
      { name: 'Git', experience: 'Avanzado', projects: 'Control de versiones en equipo' },
      { name: 'Docker', experience: 'Intermedio', projects: 'Containerización de aplicaciones' },
      { name: 'Postman', experience: 'Avanzado', projects: 'Pruebas y documentación de APIs' },
      { name: 'VS Code', experience: 'Avanzado', projects: 'Desarrollo y extensiones' },
      { name: 'Odoo', experience: 'Intermedio', projects: 'Módulos personalizados' }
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
      className="min-h-screen bg-gradient-to-br from-[#081510] via-[#0f2c1f] to-[#06120c] relative overflow-hidden text-white"
    >
      {/* Glows de fondo metálicos */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-grass-400/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-sky-400/20 rounded-full filter blur-3xl pointer-events-none"></div>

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
            Sobre <span className="bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-sky-300 bg-clip-text text-transparent">Mí</span>
          </motion.h1>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center justify-center space-x-2 text-sky-300"
          >
            <span className="text-lg font-bold">Desarrollador Full Stack</span>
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
          <h2 className="text-2xl md:text-3xl font-black mb-6 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-sky-300 bg-clip-text text-transparent">
            Perfil Profesional
          </h2>
          <p className="text-base md:text-lg text-emerald-100 leading-relaxed font-medium">
            {personalInfo.objetivo}
          </p>
        </motion.section>

        {/* Educación */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-12 bg-[#0e231a]/85 backdrop-blur-xl metallic-dual-border rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-sky-300 bg-clip-text text-transparent">
            Educación
          </h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 
                          before:w-1.5 before:bg-gradient-to-b before:from-[#4cd137] before:to-sky-400 
                          before:rounded-full hover:translate-x-2 transition-transform duration-300"
              >
                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                <p className="text-sky-300 font-extrabold mt-1">{edu.institution}</p>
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
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-sky-300 bg-clip-text text-transparent">
            Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {Object.entries(technicalSkills).map(([category, skills], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 + categoryIndex * 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-extrabold mb-4 text-white border-b border-[#1e4f35] pb-2">{category}</h3>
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
                          <h4 className="text-lg font-bold text-white">{skill.name}</h4>
                          <span className="px-3 py-1 text-xs font-black rounded-full 
                                         bg-gradient-to-r from-grass-600/40 to-sky-600/40 text-white border border-[#73f0a5]/40">
                            {skill.experience}
                          </span>
                        </div>
                        <p className="text-sm text-emerald-200/80 font-medium">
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
          <h2 className="text-2xl md:text-3xl font-black mb-8 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-sky-300 bg-clip-text text-transparent">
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
                          hover:border-sky-400 shadow-md hover:shadow-xl transition-all duration-300"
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
          <div className="flex items-center justify-center space-x-3 text-sky-300">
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