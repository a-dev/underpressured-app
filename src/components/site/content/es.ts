export const layout = {
  skipLink: "Saltar al contenido",
  lastUpdated: "Última actualización: {date}",
  socialImageAlt:
    "Icono de la app Underpressured con el texto en inglés «Compress, convert, and resize images on Mac. Process a folder of images together.»",
} as const;

export const header = {
  languageLabel: "Idioma",
} as const;

export const footer = {
  label: "Pie de página",
  links: [
    { href: "/help", label: "Ayuda", hint: "Guías y respuestas" },
    { href: "/compare", label: "Comparativa", hint: "Frente a otras apps" },
    { href: "/benchmarks", label: "Pruebas", hint: "Velocidad y tamaño" },
    { href: "/support", label: "Soporte", hint: "Escribe al desarrollador" },
    { href: "/privacy", label: "Privacidad", hint: "Lo que se queda en tu Mac" },
  ],
  license: "Licencia MIT, 2026",
  builtBy: "creado por",
} as const;

export const notFound = {
  title: "Underpressured, página no encontrada",
  heading: "Esta página no existe.",
  text: "Puede que el enlace esté desactualizado o que la dirección sea incorrecta. Vuelve a la página de inicio para leer sobre Underpressured y ver sus pruebas.",
  navLabel: "Página no encontrada",
  home: "Volver a Underpressured",
  support: "Contactar con soporte",
} as const;
