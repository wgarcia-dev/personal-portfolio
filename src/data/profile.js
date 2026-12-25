// Sustituye los textos y contactos por tus datos definitivos.
// Un contacto con value: "" se muestra como pendiente, sin un enlace ficticio.
export const profile = {
  name: "William García",
  role: "Ingeniero de software",

  introduction:
    "Me gusta transformar ideas en aplicaciones útiles. Disfruto entender los problemas, aprender con cada proyecto y construir soluciones que hagan más sencillo el día a día.",
  about:
    "Soy ingeniero de software y me interesa crear aplicaciones que tengan sentido para las personas que las usan. Me gusta trabajar con curiosidad, cuidar los detalles y compartir lo que aprendo en el camino.",

  terminal: [
    { key: "enfoque", value: "crear soluciones útiles" },
    { key: "actitud", value: "aprender haciendo" },
    { key: "valores", value: "claridad y colaboración" },
  ],

  interests: [
    {
      id: "building",
      title: "Resolver problemas",
      description:
        "Entender una necesidad, dividirla en pasos y convertirla en una solución que pueda usarse.",
    },

    {
      id: "learning",
      title: "Seguir aprendiendo",
      description:
        "Explorar ideas nuevas y ponerlas en práctica con proyectos personales.",
    },

    {
      id: "teamwork",
      title: "Construir en equipo",
      description:
        "Escuchar otras perspectivas, compartir conocimientos y mejorar a través del feedback.",
    },
  ],

  contacts: {
    email: { value: "williamgs789@gmail.com", label: "Correo electrónico" },
    linkedin: { value: "https://www.linkedin.com/in/wgarcias4/", label: "LinkedIn" },
    github: { value: "https://github.com/wgarcia-dev", label: "GitHub" },
  },
};
