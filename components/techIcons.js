import {
  SiDotnet, SiAngular, SiReact, SiTypescript, SiNextdotjs, SiDocker, SiKubernetes, SiNodedotjs,
  SiJavascript, SiRabbitmq, SiExpress, SiMysql, SiMongodb, SiFirebase, SiTailwindcss, SiMui,
  SiVercel, SiGit, SiJest, SiPostman,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { VscAzure } from 'react-icons/vsc';
import { TbBrandCSharp, TbApi, TbTopologyStar3, TbDatabase, TbInfinity } from 'react-icons/tb';

/** Brand icon + colour for each tech name used on the site. */
export const techIcons = {
  JavaScript: [SiJavascript, '#f7df1e'],
  'React.js': [SiReact, '#61dafb'],
  Angular: [SiAngular, '#dd0031'],
  'C#': [TbBrandCSharp, '#9b4f96'],
  '.NET Core': [SiDotnet, '#512bd4'],
  'Node.js': [SiNodedotjs, '#5fa04e'],
  TypeScript: [SiTypescript, '#3178c6'],
  'REST API': [TbApi, '#0d9488'],
  RabbitMQ: [SiRabbitmq, '#ff6600'],
  'Express.js': [SiExpress, '#888888'],
  MySQL: [SiMysql, '#4479a1'],
  MongoDB: [SiMongodb, '#47a248'],
  Firebase: [SiFirebase, '#ffca28'],
  'Entity Framework': [TbDatabase, '#512bd4'],
  TailwindCSS: [SiTailwindcss, '#06b6d4'],
  'Material UI': [SiMui, '#007fff'],
  Docker: [SiDocker, '#2496ed'],
  Kubernetes: [SiKubernetes, '#326ce5'],
  AWS: [FaAws, '#ff9900'],
  Azure: [VscAzure, '#0078d4'],
  'Next.js': [SiNextdotjs, 'currentColor'],
  Vercel: [SiVercel, 'currentColor'],
  Git: [SiGit, '#f05032'],
  Jest: [SiJest, '#c21325'],
  Postman: [SiPostman, '#ff6c37'],
  'CI/CD': [TbInfinity, '#0d9488'],
  Microservices: [TbTopologyStar3, '#6366f1'],
};
