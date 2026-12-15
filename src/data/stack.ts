import ArrowLeftRight from '@lucide/astro/icons/arrow-left-right';
import BookOpenText from '@lucide/astro/icons/book-open-text';
import Bot from '@lucide/astro/icons/bot';
import Braces from '@lucide/astro/icons/braces';
import ClipboardList from '@lucide/astro/icons/clipboard-list';
import CodeXml from '@lucide/astro/icons/code-xml';
import Database from '@lucide/astro/icons/database';
import FileCode from '@lucide/astro/icons/file-code';
import FlaskConical from '@lucide/astro/icons/flask-conical';
import Images from '@lucide/astro/icons/images';
import KeyRound from '@lucide/astro/icons/key-round';
import LayoutTemplate from '@lucide/astro/icons/layout-template';
import ListChecks from '@lucide/astro/icons/list-checks';
import Monitor from '@lucide/astro/icons/monitor';
import Package from '@lucide/astro/icons/package';
import Plug from '@lucide/astro/icons/plug';
import Puzzle from '@lucide/astro/icons/puzzle';
import Rocket from '@lucide/astro/icons/rocket';
import Server from '@lucide/astro/icons/server';
import ShieldCheck from '@lucide/astro/icons/shield-check';
import Sparkles from '@lucide/astro/icons/sparkles';
import SquareTerminal from '@lucide/astro/icons/square-terminal';
import Terminal from '@lucide/astro/icons/terminal';
import Webhook from '@lucide/astro/icons/webhook';
import {
  siAngular,
  siClaude,
  siDocker,
  siFastapi,
  siGithubactions,
  siGitlab,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOpencode,
  siPhp,
  siPostgresql,
  siPython,
  siRabbitmq,
  siReact,
  siRedis,
  siRender,
  siSupabase,
  siTypescript,
} from 'simple-icons';

import { PLACES, type Area } from './skill-types';

/** Drawn here: OpenAI and AWS do not allow their logos in the icon set. */
const SPARK =
  'M12 1c1.100 7 3.900 9.900 11 11-7.100 1.100-9.900 4-11 11-1.100-7-3.900-9.900-11-11 7.100-1.100 9.900-4 11-11z';
const CLOUD =
  'M6.800 19.500A5.300 5.300 0 0 1 6 9a6.800 6.800 0 0 1 13 1.700 4.500 4.500 0 0 1-.8 8.800z';

/** One tab each, as an application is built, and AI at the end because it crosses them all.
    The first one is open when the page loads. */
export const areas: Area[] = [
  {
    name: 'Backend',
    color: '#f5d90a',
    icon: Server,
    groups: [
      {
        name: 'Desarrollo',
        icon: CodeXml,
        skills: [
          {
            name: 'Python',
            logo: siPython.path,
            text: 'API, procesos en segundo plano y pruebas.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'FastAPI',
            logo: siFastapi.path,
            text: 'API de productos con IA y de mi web de noticias.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'PHP',
            logo: siPhp.path,
            text: 'Funcionalidades de la tienda online.',
            places: [PLACES.funiglobal],
          },
          {
            name: 'Node.js',
            logo: siNodedotjs.path,
            text: 'Integraciones con otros servicios y herramientas internas.',
            places: [PLACES.funiglobal, PLACES.neux],
          },
        ],
      },
      {
        name: 'Bases de datos',
        icon: Database,
        skills: [
          {
            name: 'PostgreSQL',
            logo: siPostgresql.path,
            text: 'Diseño de los datos y sus consultas.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'Supabase',
            logo: siSupabase.path,
            text: 'Base de datos en la nube de productos con IA.',
            places: [PLACES.neux],
          },
          {
            name: 'MySQL',
            logo: siMysql.path,
            text: 'Datos y consultas de la tienda online.',
            places: [PLACES.funiglobal],
          },
          {
            name: 'MongoDB',
            logo: siMongodb.path,
            text: 'Revisión de datos al investigar incidencias.',
            places: [PLACES.bahia],
          },
        ],
      },
      {
        name: 'Colas y caché',
        icon: ArrowLeftRight,
        skills: [
          {
            name: 'Redis',
            logo: siRedis.path,
            text: 'Caché y tareas en segundo plano.',
            places: [PLACES.funiglobal, PLACES.neux],
          },
          {
            name: 'RabbitMQ',
            logo: siRabbitmq.path,
            text: 'Comunicación entre los distintos servicios.',
            places: [PLACES.funiglobal],
          },
        ],
      },
      {
        name: 'Integraciones',
        icon: Plug,
        skills: [
          {
            name: 'API REST',
            icon: Braces,
            text: 'Conexión entre servicios propios y de terceros.',
            places: [PLACES.funiglobal, PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'Webhooks',
            icon: Webhook,
            text: 'Avisos en tiempo real de servicios externos.',
            places: [PLACES.neux],
          },
          {
            name: 'OAuth',
            icon: KeyRound,
            text: 'Inicio de sesión con cuentas externas.',
            places: [PLACES.own],
          },
        ],
      },
    ],
  },
  {
    name: 'Frontend',
    color: '#1fd0f0',
    icon: Monitor,
    groups: [
      {
        name: 'Frameworks',
        icon: LayoutTemplate,
        skills: [
          {
            name: 'React',
            logo: siReact.path,
            text: 'Interfaces de producto y mi web de noticias.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'Angular',
            logo: siAngular.path,
            text: 'Aplicación interna de gestión.',
            places: [PLACES.funiglobal],
          },
        ],
      },
      {
        name: 'Lenguaje',
        icon: FileCode,
        skills: [
          {
            name: 'TypeScript',
            logo: siTypescript.path,
            text: 'Integraciones e interfaces web.',
            places: [PLACES.funiglobal, PLACES.neux, PLACES.newspaper],
          },
        ],
      },
    ],
  },
  {
    name: 'Infraestructura',
    shortName: 'Infra',
    color: '#ff4f8f',
    icon: Rocket,
    groups: [
      {
        name: 'Servidores',
        icon: Server,
        skills: [
          {
            name: 'Docker',
            logo: siDocker.path,
            text: 'Entornos de desarrollo y despliegues.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'Linux',
            logo: siLinux.path,
            text: 'Servidores y entornos de trabajo.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'Render',
            logo: siRender.path,
            text: 'Configuración de entornos y despliegues.',
            places: [PLACES.neux],
          },
          {
            name: 'AWS S3',
            logo: CLOUD,
            text: 'Almacenamiento de imágenes y vídeos.',
            places: [PLACES.neux],
          },
        ],
      },
      {
        name: 'Publicación',
        icon: Rocket,
        skills: [
          {
            name: 'GitHub Actions',
            logo: siGithubactions.path,
            text: 'Pruebas y publicación automáticas.',
            places: [PLACES.neux, PLACES.portfolio],
          },
          {
            name: 'GitLab CI',
            logo: siGitlab.path,
            text: 'Pruebas y despliegue de mi web de noticias.',
            places: [PLACES.newspaper],
          },
        ],
      },
    ],
  },
  {
    name: 'Inteligencia artificial',
    shortName: 'IA',
    color: '#a27bff',
    icon: Sparkles,
    groups: [
      {
        name: 'En productos',
        icon: Package,
        skills: [
          {
            name: 'OpenAI API',
            logo: SPARK,
            text: 'Generación de imágenes y un asistente personal.',
            places: [PLACES.neux, PLACES.own],
          },
          {
            name: 'RAG',
            icon: BookOpenText,
            text: 'Un chatbot que responde con mi propia información.',
            places: [PLACES.own],
          },
          {
            name: 'Imagen y vídeo',
            icon: Images,
            text: 'Contenido visual para productos.',
            places: [PLACES.neux],
          },
        ],
      },
      {
        name: 'Para programar',
        icon: Terminal,
        skills: [
          {
            name: 'Claude Code',
            logo: siClaude.path,
            text: 'Planificar, programar y revisar.',
            places: [PLACES.neux, PLACES.newspaper],
          },
          {
            name: 'Codex',
            icon: SquareTerminal,
            text: 'Apoyo en tareas de desarrollo.',
          },
          {
            name: 'OpenCode',
            logo: siOpencode.path,
            text: 'Apoyo en tareas de desarrollo.',
          },
        ],
      },
      {
        name: 'Agentes',
        icon: Bot,
        skills: [
          {
            name: 'Agentes de IA',
            icon: Bot,
            text: 'Reparto de tareas y revisión independiente.',
            places: [PLACES.neux],
          },
          {
            name: 'MCP',
            logo: siModelcontextprotocol.path,
            text: 'Conexión de los agentes con otras herramientas.',
            places: [PLACES.neux],
          },
          {
            name: 'Skills',
            icon: Puzzle,
            text: 'Flujos de trabajo que reutilizan los agentes.',
            places: [PLACES.neux],
          },
        ],
      },
      {
        name: 'Metodologías',
        icon: ListChecks,
        skills: [
          {
            name: 'TDD',
            icon: FlaskConical,
            text: 'Lógica de negocio y cambios delicados.',
            places: [PLACES.daily],
          },
          {
            name: 'Spec-driven',
            icon: ClipboardList,
            text: 'Acordar el alcance antes de un cambio grande.',
            places: [PLACES.daily],
          },
          {
            name: 'Guardrails',
            icon: ShieldCheck,
            text: 'Límites automáticos para el código hecho con IA.',
            places: [PLACES.daily],
          },
        ],
      },
    ],
  },
];
