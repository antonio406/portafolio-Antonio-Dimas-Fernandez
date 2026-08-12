import { motion } from "framer-motion";
import { useState } from "react";
import reporte from "../assets/REPORTE DE ESTADIA FINAL ADF.pdf";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [imageError, setImageError] = useState(false);
  const previewUrl = project.liveUrl
    ? `https://s.wordpress.com/mshots/v1/${encodeURIComponent(project.liveUrl)}?w=400`
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-[#0e231a]/85 backdrop-blur-xl rounded-3xl metallic-dual-border 
                 hover:border-[#4cd137] overflow-hidden shadow-2xl hover:shadow-grass-500/25 
                 transform hover:-translate-y-2 transition-all duration-500"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#081811]">
        {!imageError && project.liveUrl ? (
          <img
            src={previewUrl}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-[#081811] flex items-center justify-center border-b border-[#1e4f35]">
            <span className="text-emerald-200/70 text-sm font-bold">Vista previa no disponible</span>
          </div>
        )}
      </div>

      <div className="relative z-20 p-6 sm:p-7">
        <h3 className="text-xl font-extrabold mb-3 text-white group-hover:text-[#73f0a5] transition-colors">
          {project.title}
        </h3>
        <p className="text-emerald-100/90 text-sm mb-5 line-clamp-3 leading-relaxed font-medium">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-black bg-[#081811] text-[#73f0a5] rounded-xl
                         border border-[#73f0a5]/40 shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex justify-end">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-extrabold text-[#73f0a5] hover:text-white 
                       bg-[#081811] px-4 py-2 rounded-xl border border-[#73f0a5]/40 hover:border-[#73f0a5] transition-all group"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 13v10h-21v-19h12v2h-10v15h17v-8h2zm3-12h-10.988l4.035 4-6.977 7.07 2.828 2.828 6.977-7.07 4.125 4.172v-11z"/>
              </svg>
              Ver sitio
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

interface Doc {
  title: string;
  description: string;
  fileUrl: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: "Sistema de Citas",
      description:
        "Aplicación web de gestión de citas desarrollada con React y Vite en el frontend, Node.js y Express en el backend, y MySQL como base de datos. Permite crear, actualizar y eliminar citas, con rutas RESTful y una interfaz responsiva y moderna.",
      technologies: ["React", "Vite", "Node.js", "Express", "MySQL"],
      liveUrl: "https://citas-lhxq.vercel.app/",
    },
    {
      title: "Sistema de Citas (CodeIgniter)",
      description:
        "Sistema de agendamiento y administración de citas desarrollado con CodeIgniter (PHP) en el backend y MySQL como base de datos.",
      technologies: ["CodeIgniter", "PHP", "MySQL", "Bootstrap", "CSS"],
      liveUrl: "https://citascd3.freedev.app/index.php/login",
    },
    {
      title: "GJIMAR — Sitio Corporativo",
      description:
        "Sitio web profesional para GJIMAR, con diseño moderno y optimización SEO.",
      technologies: ["React", "Vite", "Vanilla CSS"],
      liveUrl: "https://www.gjimar.com.mx/",
    },
    {
      title: "Baez Ópticos — Sitio Web",
      description:
        "Sitio web de óptica desarrollado con HTML, CSS y JavaScript puro. Interfaz intuitiva y diseño responsive, optimizado para navegadores modernos.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://antonio-1000.github.io/Baez_Opticos/index.html",
    },
  ];

  const supportProjects: Project[] = [
    {
      title: "Benotto México",
      description: "Soporte técnico y mantenimiento para el sitio web de Benotto México, la reconocida marca de bicicletas. Optimización de rendimiento y resolución de problemas técnicos.",
      technologies: ["Yii", "PHP", "MySQL", "WooCommerce", "Vanilla CSS", "Bootstrap"],
      liveUrl: "https://benotto.com/",
    },
    {
      title: "Clientes — Aracely Austria",
      description: "Soporte técnico y mantenimiento para el portal web corporativo de clientes de Aracely Austria.",
      technologies: ["PHP", "CSS", "JavaScript", "MySQL"],
      liveUrl: "https://clientes.aracelyaustria.com/",
    },
  ];

  const docs: Doc[] = [
    {
      title: "Liberación de TSU",
      description: "Documento oficial de liberación de Técnico Superior Universitario.",
      fileUrl: reporte,
    },
    {
      title: "Liberación de Ingeniería",
      description: "Documento oficial de liberación de Ingeniería.",
      fileUrl: reporte,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pb-16 px-4 sm:px-6 relative overflow-hidden text-white"
    >
      {/* Decorative glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-grass-400/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Sección de Proyectos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Mis Proyectos
          </h1>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto font-medium">
            Una selección de mis trabajos más recientes, desarrollados con las últimas tecnologías web.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Sección de Documentos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-24 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-4 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Experiencia Profesional
          </h2>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto font-medium">
            Documentación oficial y certificaciones que respaldan mi trayectoria profesional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {docs.map((doc, index) => (
            <motion.div
              key={doc.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            >
              <DocCard key={doc.title} doc={doc} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Sección de Soporte Técnico */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-24 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-4 bg-gradient-to-r from-[#4cd137] via-[#73f0a5] to-emerald-300 bg-clip-text text-transparent">
            Soporte Técnico Web
          </h2>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto font-medium">
            Sitios web a los que he brindado soporte técnico y mantenimiento.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {supportProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const DocCard = ({ doc, index }: { doc: Doc; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="group relative bg-[#0e231a]/85 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl 
                 transition-all duration-300 metallic-dual-border hover:border-[#73f0a5] p-7"
    >
      <div className="relative z-10">
        <h3 className="text-xl font-extrabold mb-3 text-white group-hover:text-[#73f0a5] transition-colors">
          {doc.title}
        </h3>
        <p className="text-emerald-100/90 text-sm mb-6 leading-relaxed font-medium">
          {doc.description}
        </p>
        <a
          href={doc.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-extrabold text-[#73f0a5] hover:text-white 
                   bg-[#081811] px-4 py-2 rounded-xl border border-[#73f0a5]/40 transition-all group"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3l8 8h-6v10h-4v-10h-6l8-8z"/>
          </svg>
          Ver documento
        </a>
      </div>
    </motion.div>
  );
};

export default Projects;
