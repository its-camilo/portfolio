import type { DeveloperInfo } from '@/types';
import { getAllTechnologies } from '@/data/projects';

export type DeveloperLanguage = 'en' | 'es';

/** Single source for the public title (hero, About, Footer and SEO all read from here). */
export const getDeveloperTitle = (language: DeveloperLanguage): string =>
  language === 'es' ? developerInfo.titleEs : developerInfo.title;

/** Biography split into paragraphs for the active language. */
export const getDeveloperBiography = (language: DeveloperLanguage): string[] =>
  (language === 'es' ? developerInfo.biographyEs : developerInfo.biography).split('\n\n');

export const developerInfo: DeveloperInfo = {
  name: 'Camilo Alejandro Lagos Malaver',
  alternateName: 'Camilo Lagos',
  title: 'Full Stack Developer | Junior Game Developer',
  titleEs: 'Desarrollador Full Stack | Desarrollador de Videojuegos Junior',
  heroIntroduction: 'Creating interactive experiences through video games and web applications.',
  education: {
    university: 'National University of Colombia',
    degree: 'Computer & Systems Engineering'
  },
  biography: `I am Camilo, an 8th-semester Systems and Computer Engineering student at Universidad Nacional de Colombia. I am a Software Engineer at the Informatics Unit of the Faculty of Economic Sciences (UIFCE), where I develop and maintain internal web applications. I am also building a 3D simulator of the UNAL campus and the UNAL intelligent assistant, which I develop together with Yony Chaparro for the GSSC x COLOMBIA 2027 team.

I am passionate about creating interactive experiences that engage users, whether through immersive video games or intuitive web applications. My background in computer science gives me a solid foundation in algorithms, data structures, and software architecture.`,
  biographyEs: `Soy Camilo, estudiante de 8.º semestre de Ingeniería de Sistemas y Computación en la Universidad Nacional de Colombia. Soy Ingeniero de software en la Unidad de Informática de la Facultad de Ciencias Económicas (UIFCE), donde desarrollo y mantengo aplicativos web internos. Además, construyo un simulador 3D del campus de la UNAL y el Asistente Inteligente UNAL, que desarrollo junto con Yony Chaparro para el equipo GSSC x COLOMBIA 2027.

Me apasiona crear experiencias interactivas que involucren a los usuarios, ya sea a través de videojuegos inmersivos o aplicaciones web intuitivas. Mi formación en ciencias de la computación me da una base sólida en algoritmos, estructuras de datos y arquitectura de software.`,
  skills: [
    'Game Development',
    'VR Development',
    'Web Development',
    'Design Patterns',
    'Object-Oriented Programming',
    'Full-Stack Development',
    'Java',
    'Python',
    'AI & MCPs'
  ],
  // Derived from project technologies — keep in sync via getAllTechnologies()
  technologies: getAllTechnologies(),
  awards: [
    'Finalista de la Hackathon de Innovación en Sistemas de Alerta Temprana Comunitarios de Bajo Costo'
  ],
  location: 'Colombia',
  email: 'camiloalejandrolagosmalaver@gmail.com',
  socialLinks: {
    github: 'https://github.com/its-camilo',
    linkedin: 'https://www.linkedin.com/in/camilo-alejandro-lagos-malaver-0a363b364/',
    googlePlay: 'https://play.google.com/store/apps/dev?id=5796610576483017103',
    metaStore: 'https://www.meta.com/experiences/profile/26200747462912290/',
    linktree: 'https://linktr.ee/its_camilo',
    itchio: 'https://its-camilo.itch.io'
  },
  cvUrl: 'https://drive.google.com/drive/folders/10TAY8yCDxAuCCGQxvKdTVb6UMgaDsJb4?usp=drive_link',
  // Brand card used as og:image, twitter:image and default SEO image (no stock photos).
  seoImage: 'https://its-camilo.github.io/portfolio/og-image.png'
};

// Alias for backward compatibility
export const photographerInfo = developerInfo;
