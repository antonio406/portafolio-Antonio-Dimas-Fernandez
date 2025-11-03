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
      className="group relative bg-[#2D3748] rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
      
      <div className="relative aspect-[16/9] overflow-hidden">
        {!imageError && project.liveUrl ? (
          <img
            src={previewUrl}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
            <span className="text-gray-400">Vista previa no disponible</span>
          </div>
        )}
      </div>

      <div className="relative z-20 p-6">
        <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium bg-gray-700/50 text-gray-300 rounded-full
                         border border-gray-600"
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
              className="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white 
                       transition-colors group"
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
      className="min-h-screen pt-8 pb-16 px-4 sm:px-6 
                 bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 
                 dark:from-gray-900 dark:via-gray-950 dark:to-black
                 text-gray-100"
    >
      <div className="max-w-6xl mx-auto">
        {/* Sección de Proyectos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
            Mis Proyectos
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
            Experiencia Profesional
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
            Soporte Técnico Web
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Sitios web a los que he brindado soporte técnico y mantenimiento.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <ProjectCard
              project={{
                title: "Benotto México",
                description: "Soporte técnico y mantenimiento para el sitio web de Benotto México, la reconocida marca de bicicletas. Optimización de rendimiento y resolución de problemas técnicos.",
                technologies: ["Yii", "PHP", "MySQL", "WooCommerce","Vanilla css","Bootstrap"],
                liveUrl: "https://benotto.com/",
              }}
              index={0}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const SectionTitle = ({ title, subtitle, className = "" }: { title: string; subtitle: string; className?: string }) => (
  <div className={`text-center mb-10 ${className}`}>
    <motion.h1
      initial={{ y: -20 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="text-4xl font-extrabold"
    >
      {title}
    </motion.h1>
    <p className="text-gray-200 mt-2 text-sm">{subtitle}</p>
  </div>
);

const DocCard = ({ doc, index }: { doc: Doc; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="group relative bg-[#2D3748] rounded-xl overflow-hidden hover:shadow-2xl 
                 transition-all duration-300 border border-gray-700/50 p-6"
    >
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
          {doc.title}
        </h3>
        <p className="text-gray-300 text-sm mb-6">
          {doc.description}
        </p>
        <a
          href={doc.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white 
                   transition-colors group"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3l8 8h-6v10h-4v-10h-6l8-8z"/>
          </svg>
          Ver documento
        </a>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-700/0 to-gray-900/30 opacity-0 
                    group-hover:opacity-100 transition-opacity duration-300"></div>
    </motion.div>
  );
};

export default Projects;
