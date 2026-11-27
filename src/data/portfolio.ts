import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Smartphone,
  MonitorSmartphone,
  PenTool,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const profile = {
  name: 'Fenet Girma',
  title: 'Frontend & Mobile Developer',
  intro:
    'I build modern, responsive, and user-friendly web and mobile applications. I enjoy transforming ideas into practical digital experiences through clean design and technology.',
  github: 'https://github.com/fenigirma1-cpu',
  linkedin: 'https://www.linkedin.com/in/fenet-girma',
  email: 'fenigirma1@gmail.com',
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];

export type SkillCategory = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: ['React Native', 'Expo'],
  },
  {
    title: 'Backend',
    icon: MonitorSmartphone,
    skills: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    icon: Code2,
    skills: ['MongoDB'],
  },
  {
    title: 'Tools',
    icon: PenTool,
    skills: ['Git', 'GitHub', 'VS Code', 'Figma'],
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string | null;
  githubUrl: string | null;
};

export const projects: Project[] = [
  {
    id: 'edunova',
    name: 'EduNova',
    description:
      'An educational platform concept designed to connect learners with curated courses, track progress, and make online learning more engaging and accessible.',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    image: '/images/edunova.svg',
    liveUrl: null,
    githubUrl: 'https://github.com/fenigirma1-cpu',
  },
  {
    id: 'instructor-evaluation',
    name: 'Instructor Evaluation System',
    description:
      'A web-based university instructor evaluation system that lets students submit structured feedback and gives administrators clear analytics on teaching performance.',
    tags: ['React', 'Express.js', 'MongoDB'],
    image: '/images/instructor-evaluation.svg',
    liveUrl: null,
    githubUrl: 'https://github.com/fenigirma1-cpu',
  },
  {
    id: 'cineworld',
    name: 'CineWorld',
    description:
      'A movie discovery and entertainment application for browsing trending films, exploring details, and building a personal watchlist with a clean, modern interface.',
    tags: ['React Native', 'Expo', 'JavaScript'],
    image: '/images/cineworld.svg',
    liveUrl: null,
    githubUrl: 'https://github.com/fenigirma1-cpu',
  },
  {
    id: 'amanah',
    name: 'AMANAH',
    description:
      "A women's safety and emergency support concept providing quick access to trusted contacts, location sharing, and resources — designed with privacy and reliability in mind.",
    tags: ['React Native', 'Expo', 'Node.js'],
    image: '/images/amanah.svg',
    liveUrl: null,
    githubUrl: 'https://github.com/fenigirma1-cpu',
  },
  {
    id: 'amazon-storefront',
    name: 'Amazon Storefront Concept',
    description:
      'A responsive e-commerce storefront concept inspired by familiar shopping flows, built with semantic HTML, CSS, and interactive JavaScript product behavior.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/amazon-html-javascript.svg',
    liveUrl: null,
    githubUrl: 'https://github.com/fenigirma1-cpu',
  },
  {
    id: 'timewis',
    name: 'TimeWis',
    description:
      'A Python productivity and time-management app concept with focus sessions, progress tracking, and a calm dashboard designed to help users make time work for them.',
    tags: ['Python', 'Flask', 'SQLite'],
    image: '/images/timewis-python.svg',
    liveUrl: null,
    githubUrl: 'https://github.com/fenigirma1-cpu',
  },
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: 'Frontend Web Development',
    description:
      'Building fast, accessible, and maintainable web applications with React and TypeScript, focused on clean component architecture.',
    icon: Code2,
  },
  {
    title: 'Mobile App Development',
    description:
      'Creating cross-platform mobile experiences with React Native and Expo that feel native on both iOS and Android.',
    icon: Smartphone,
  },
  {
    title: 'Responsive Website Design',
    description:
      'Designing layouts that look and work beautifully across desktop, tablet, and mobile with a mobile-first approach.',
    icon: MonitorSmartphone,
  },
  {
    title: 'UI/UX Implementation',
    description:
      'Turning Figma designs into pixel-perfect, interactive interfaces with thoughtful motion and consistent design systems.',
    icon: PenTool,
  },
];
