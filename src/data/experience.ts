export interface Job {
  role: string;
  company: string;
  start: string;
  /** Missing while the job is the current one. */
  end?: string;
  /** What the position was about. In the past once it has ended. */
  summary: string;
  /** Kinds of work, with no client, internal or team details. */
  tasks: string[];
}

/** From the first job to the current one. */
export const jobs: Job[] = [
  {
    role: 'Backend Developer',
    company: 'Funiglobal',
    start: '2021-09',
    end: '2025-03',
    summary:
      'Desarrollé, ayudé y colaboré en un equipo para gestionar los servicios de un e-commerce textil: la web, el proceso de compra, los envíos y los procesos internos.',
    tasks: [
      'Funcionalidades y soporte en diferentes herramientas y procesos',
      'Integración con API para diferentes tipos de servicios',
      'Herramientas internas para los diferentes equipos',
      'Consultas SQL, automatizaciones e informes',
    ],
  },
  {
    role: 'Application Support Specialist',
    company: 'Bahía Software',
    start: '2025-03',
    end: '2026-03',
    summary:
      'Di soporte a aplicaciones del sector financiero y colaboré en la investigación y resolución de incidencias.',
    tasks: [
      'Análisis y seguimiento de incidencias',
      'Consultas SQL para revisar y validar datos',
      'Scripts de apoyo para agilizar el diagnóstico',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Neux',
    start: '2026-08',
    summary:
      'Desarrollo el backend de productos con IA para aplicaciones web y móviles, con Python, FastAPI, Node.js y PostgreSQL.',
    tasks: [
      'API y nuevas funcionalidades',
      'Integración de modelos de IA, pagos, almacenamiento en la nube y sistemas de clientes',
      'Generación de imágenes y vídeos con IA en segundo plano',
      'Mejora de la seguridad, los permisos y las pruebas automáticas',
      'Despliegues, herramientas internas de supervisión y resolución de errores en producción',
    ],
  },
];
