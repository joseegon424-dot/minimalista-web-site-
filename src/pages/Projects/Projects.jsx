import React from "react";
import "./projects.css";
import { Link } from "react-router-dom";
import { useScramble } from "use-scramble";

const useMultipleScrambles = (projects) => {
  return projects.map((project) => {
    const { ref: titleRef } = useScramble({
      text: project.title,
      speed: 1000,
    });
    const { ref: copyRef } = useScramble({
      text: project.copy,
      speed: 1000,
    });
    return { ...project, titleRef, copyRef };
  });
};

const Projects = () => {
  const projectData = [
    {
      title: "Arte Web Dinámico",
      copy: "Creando visuales atractivos para la web",
      year: "2024",
    },
    {
      title: "Diseño de Medios Interactivos",
      copy: "Fusionando interactividad con diseño centrado en el usuario",
      year: "2023",
    },
    {
      title: "Innovaciones UX Móvil",
      copy: "Mejorando la experiencia móvil",
      year: "2025",
    },
    {
      title: "Arquitectura de Soluciones en la Nube",
      copy: "Construyendo aplicaciones escalables y seguras",
      year: "2024",
    },
    {
      title: "IA para Análisis Predictivo",
      copy: "Integrando IA para predecir tendencias",
      year: "2023",
    },
    {
      title: "Desarrollo Blockchain",
      copy: "Desarrollando sistemas blockchain seguros",
      year: "2025",
    },
    {
      title: "Analítica de Datos Avanzada",
      copy: "Utilizando big data para impulsar el crecimiento empresarial",
      year: "2022",
    },
    {
      title: "Creación de Contenido VR",
      copy: "Creando VR inmersiva para educación",
      year: "2023",
    },
    {
      title: "Optimización E-commerce",
      copy: "Mejorando compras en línea con e-com a medida",
      year: "2024",
    },
    {
      title: "Tecnologías Inteligentes",
      copy: "Integrando tecnología inteligente",
      year: "2025",
    },
  ];

  const scrambledProjects = useMultipleScrambles(projectData);

  return (
    <div className="container page-projects">
      {scrambledProjects.map((project, index) => (
        <Link to="/" key={index}>
          <div className="project-item">
            <div className="project-title">
              <p ref={project.titleRef}>{project.title}</p>
            </div>
            <div className="project-copy">
              <p ref={project.copyRef}>{project.copy}</p>
            </div>
            <div className="project-divider"></div>
            <div className="project-year">
              <p>{project.year}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Projects;
