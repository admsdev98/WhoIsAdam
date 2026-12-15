import {
  siAngular,
  siClaude,
  siDocker,
  siExpress,
  siFastapi,
  siGithubactions,
  siGitlab,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siRabbitmq,
  siReact,
  siRedis,
  siRender,
  siStripe,
  siSupabase,
  siTypescript,
} from 'simple-icons';

/** Drawn here: OpenAI and AWS do not allow their logos in the icon set. */
const SPARK =
  'M12 1c1.100 7 3.900 9.900 11 11-7.100 1.100-9.900 4-11 11-1.100-7-3.900-9.900-11-11 7.100-1.100 9.900-4 11-11z';
const CLOUD =
  'M6.800 19.500A5.300 5.300 0 0 1 6 9a6.800 6.800 0 0 1 13 1.700 4.500 4.500 0 0 1-.8 8.800z';

interface Technology {
  name: string;
  /** SVG path of the logo, on a 24 by 24 grid. */
  logo: string;
}

export interface Layer {
  id: string;
  name: string;
  color: string;
  technologies: Technology[];
}

/** From what people see to what holds it up. */
export const layers: Layer[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    color: '#12b5d8',
    technologies: [
      { name: 'React', logo: siReact.path },
      { name: 'Next.js', logo: siNextdotjs.path },
      { name: 'TypeScript', logo: siTypescript.path },
      { name: 'Angular', logo: siAngular.path },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    color: '#f2c40f',
    technologies: [
      { name: 'Python', logo: siPython.path },
      { name: 'FastAPI', logo: siFastapi.path },
      { name: 'Node.js', logo: siNodedotjs.path },
      { name: 'Express', logo: siExpress.path },
      { name: 'PHP', logo: siPhp.path },
      { name: 'Stripe', logo: siStripe.path },
    ],
  },
  {
    id: 'ai',
    name: 'Inteligencia artificial',
    color: '#8b5cf6',
    technologies: [
      { name: 'OpenAI API', logo: SPARK },
      { name: 'Claude Code', logo: siClaude.path },
    ],
  },
  {
    id: 'data',
    name: 'Datos y colas',
    color: '#ff6a3d',
    technologies: [
      { name: 'PostgreSQL', logo: siPostgresql.path },
      { name: 'Supabase', logo: siSupabase.path },
      { name: 'MySQL', logo: siMysql.path },
      { name: 'MongoDB', logo: siMongodb.path },
      { name: 'Redis', logo: siRedis.path },
      { name: 'RabbitMQ', logo: siRabbitmq.path },
    ],
  },
  {
    id: 'infrastructure',
    name: 'Infraestructura',
    color: '#ec3d80',
    technologies: [
      { name: 'Docker', logo: siDocker.path },
      { name: 'Linux', logo: siLinux.path },
      { name: 'AWS S3', logo: CLOUD },
      { name: 'GitHub Actions', logo: siGithubactions.path },
      { name: 'GitLab CI', logo: siGitlab.path },
      { name: 'Render', logo: siRender.path },
    ],
  },
];
