export const project = {
  name: 'ThereWillBeCode',
  kind: 'Proyecto personal',
  url: 'https://www.therewillbecode.es/home',
  linkLabel: 'Visitar la web',
  hint: {
    mouse: 'Pon el ratón sobre la imagen y usa la rueda para ver más',
    touch: 'Desliza la imagen hacia los lados para ver más',
  },
  /**
   * In the order the captures appear. The accent ends the title. `rest` is where the captures
   * stop for each text, counted in texts: the whole part is always its own index.
   */
  captions: [
    {
      title: 'La IA, resumida y adaptada para',
      accent: 'cualquier persona',
      text: 'Escogemos las noticias más relevantes, con explicaciones sencillas, y contamos en qué afectan a la gente en su día a día.',
      rest: 0,
    },
    {
      title: 'Diferentes',
      accent: 'temáticas',
      text: 'Sociedad, trabajo, salud o política, para hacerte una idea de lo que está pasando en todo el mundo.',
      rest: 1.8,
    },
    {
      title: 'Resumida o',
      accent: 'al completo',
      text: 'Quédate con el resumen o lee la versión más amplia. Siempre con el enlace a la noticia original.',
      rest: 2.8,
    },
    {
      title: 'Guárdala o',
      accent: 'compártela',
      text: 'Guarda las noticias que más te interesen o pásaselas a alguien, sin crear una cuenta ni suscribirte.',
      rest: 3.6,
    },
    {
      title: 'Y si quieres, en',
      accent: 'tu correo',
      text: 'Deja tu email y recibe lo más importante cada domingo por la mañana.',
      rest: 4.6,
    },
    {
      title: 'Donde quieras y',
      accent: 'cuando quieras',
      text: 'En tu ordenador, en tu tablet o desde tu bolsillo.',
      rest: 5.6,
    },
  ],
};
