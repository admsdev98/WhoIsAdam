export interface Job {
  role: string;
  company: string;
  start: string;
  /** Missing while the job is the current one. */
  end?: string;
  focus: string;
  highlights: string[];
}

/** From the first job to the current one. */
export const jobs: Job[] = [
  {
    role: 'Backend Developer',
    company: 'Funiglobal',
    start: '2021-09',
    end: '2025-03',
    focus: 'Ecommerce sobre microservicios',
    highlights: [
      'Fichas de producto, carrito y checkout en PHP y PrestaShop',
      'Integración con transportistas en Node.js y TypeScript: etiquetas, devoluciones y seguimiento',
      'Comunicación entre servicios con RabbitMQ y caché con Redis',
      'Aplicación interna de gestión con Node.js y Angular',
    ],
  },
  {
    role: 'Application Support Specialist',
    company: 'Bahía Software',
    start: '2025-03',
    end: '2026-03',
    focus: 'Aplicaciones financieras en producción',
    highlights: [
      'Soporte avanzado e investigación de incidencias complejas hasta su causa',
      'Análisis de datos con SQL para validar la operativa',
      'Scripts propios para acelerar el diagnóstico',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Neux',
    start: '2026-08',
    focus: 'Productos con IA, de la base de datos al despliegue',
    highlights: [
      'Generación de imagen y vídeo con IA mediante colas y workers',
      'Diseño y pruebas del sistema de cobros con Stripe, Apple, Google Play y PayPal',
      'Control de acceso y borrado de datos personales según el RGPD',
      'Consola interna de logs, métricas y alertas, por iniciativa propia',
    ],
  },
];
