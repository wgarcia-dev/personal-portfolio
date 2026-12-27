import mysticLearnCover from "@assets/projects/mystic-learn.png";
import skyGamesCover from "@assets/projects/sky-games.png";

// demoUrl y repositoryUrl son opcionales: no se dibujan enlaces si están vacíos.
export const projects = [
  {
    id: "mystic-learn",
    title: "Mystic Learn",
    category: "Plataforma de aprendizaje",
    description:
      "Una plataforma de aprendizaje gamificada para explorar cursos, practicar con proyectos y seguir el progreso de cada lección.",
    image: mysticLearnCover,
    imageWidth: 1342,
    imageHeight: 597,
    imageAlt:
      "Página de inicio de Mystic Learn con el lema Aprende haciendo y un monitor retro",
    technologies: ["Python", "Django", "Tailwind CSS"],
    details:
      "Los estudiantes ganan experiencia al completar lecciones y pueden obtener logros y certificados. Los instructores pueden crear cursos con videos, materiales descargables y cuestionarios.",
    demoUrl: "",
    repositoryUrl: "https://github.com/wgarcia-dev/mystic-learn-project",
  },
  {
    id: "sky-games",
    title: "SkyGames",
    category: "Catálogo de videojuegos retro",
    description:
      "Un archivo web de juegos originales y ROM hacks para NES, SNES y Nintendo 64.",
    image: skyGamesCover,
    imageWidth: 1342,
    imageHeight: 635,
    imageAlt: "Portada de SkyGames con el acceso al catálogo y el logo retro",
    technologies: ["React", "TypeScript", "Tailwind CSS", "TanStack Query"],
    details:
      "El catálogo combina búsqueda por nombre y filtros por consola y categoría. Cada juego tiene una ficha con capturas, créditos e información sobre su origen.",
    repositoryUrl: "https://github.com/wgarcia-dev/sky-games",
  },
];
