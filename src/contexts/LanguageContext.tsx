import React, { createContext, useContext, useState, useCallback } from 'react';

export type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.portfolio': 'Portfolio',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    // Home page
    'home.aboutMe': 'About Me',
    'home.learnMore': 'Learn More',
    'home.technologies': 'Technologies',
    'home.technologiesSubtitle': 'Tools & technologies I work with',
    'home.featuredProjects': 'Featured Projects',
    'home.experience': 'Experience',
    'home.selectionOfWork': 'A selection of recent work',
    'home.viewAllProjects': 'View All Projects',

    // Portfolio page
    'portfolio.title': 'Projects',
    'portfolio.subtitle': 'Portfolio',
    'portfolio.all': 'All',
    'portfolio.description': 'A collection of video games, web applications, and more',
    'portfolio.noProjects': 'No projects found in this category.',

    // Categories
    'category.all': 'All',
    'category.web': 'Web',
    'category.videogames': 'Video Games',
    'category.apps': 'Apps',
    'category.iot': 'IoT',
    'category.ai-mcps': 'AI & MCPs',
    'category.corporate': 'Corporate',

    // About page
    'about.title': 'About',
    'about.skills': 'Skills',
    'about.technologies': 'Technologies',
    'about.education': 'Education',
    'about.university': 'University',
    'about.location': 'Location',
    'about.awards': 'Awards & Recognitions',
    'about.viewCV': 'View CV',

    // Contact page
    'contact.title': 'Contact',
    'contact.subtitle': 'Get in Touch',
    'contact.description': "Have a project in mind or just want to say hello? I'd love to hear from you.",
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.success': 'Message sent successfully!',
    'contact.socialLinks': 'Social Links',
    'contact.findMe': 'Find me on these platforms or reach out directly.',
    'contact.emailMe': 'Email me',

    // Developer info
    'developer.title': 'Full Stack Developer | Junior Game Developer',
    'developer.biography': 'My name is Camilo. I have experience programming video game mechanics and systems, as well as developing full-stack web applications. I am proficient in using various design patterns, such as the singleton pattern and object-oriented programming.\n\nI am passionate about creating interactive experiences that engage users, whether through immersive video games or intuitive web applications. My background in computer science gives me a solid foundation in algorithms, data structures, and software architecture.',
    'developer.skills.gameDev': 'Game Development',
    'developer.skills.vrDev': 'VR Development',
    'developer.skills.webDev': 'Web Development',
    'developer.skills.designPatterns': 'Design Patterns',
    'developer.skills.oop': 'Object-Oriented Programming',
    'developer.skills.fullstack': 'Full-Stack Development',
    'developer.education.degree': 'Computer & Systems Engineering',
    'developer.education.university': 'National University of Colombia',

    // Experience
    'experience.intern.title': 'Intern',
    'experience.intern.date': 'Jul. 2024 - Jan. 2026',
    'experience.intern.desc': 'Comprehensive academic linkage with the Department of Systems and Industrial Engineering, focused on teaching support and educational technological development.',
    'experience.junior.title': 'Junior Software Engineer',
    'experience.junior.date': 'Feb. 2026 - Present',
    'experience.junior.desc': 'Junior Web Developer – Informatics Unit (FCE). Development and maintenance of internal web applications to optimize administrative and academic processes of the Faculty of Economic Sciences.',

    // Common
    'common.repo': 'Repo',
    'common.viewCV': 'View CV',

    // Footer
    'footer.navigation': 'Navigation',
    'footer.connect': 'Social',
    'footer.rights': 'All rights reserved.',

    // Project Detail
    'project.backToProjects': 'Back to Projects',
    'project.viewRepo': 'View Repository',
    'project.watchDemo': 'Watch Demo',
    'project.fortniteIsland': 'Fortnite Island',
    'AI Development': 'AI Development',
    'VR Development': 'VR Development',
    'Game Development': 'Game Development',
    'Finalista de la Hackathon de Innovación en Sistemas de Alerta Temprana Comunitarios de Bajo Costo': 'Finalist of the Hackathon for Innovation in Low-Cost Community Early Warning Systems',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.portfolio': 'Portafolio',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',

    // Home page
    'home.aboutMe': 'Sobre mí',
    'home.learnMore': 'Conocer más',
    'home.technologies': 'Tecnologías',
    'home.technologiesSubtitle': 'Herramientas y tecnologías con las que trabajo',
    'home.featuredProjects': 'Proyectos Destacados',
    'home.experience': 'Experiencia Laboral',
    'home.selectionOfWork': 'Una selección de trabajos recientes',
    'home.viewAllProjects': 'Ver Todos los Proyectos',

    // Portfolio page
    'portfolio.title': 'Proyectos',
    'portfolio.subtitle': 'Portafolio',
    'portfolio.all': 'Todos',
    'portfolio.description': 'Una colección de videojuegos, aplicaciones web y más',
    'portfolio.noProjects': 'No se encontraron proyectos en esta categoría.',

    // Categories
    'category.all': 'Todos',
    'category.web': 'Web',
    'category.videogames': 'Videojuegos',
    'category.apps': 'Apps',
    'category.iot': 'IoT',
    'category.ai-mcps': 'IA y MCPs',
    'category.corporate': 'Corporativo',

    // About page
    'about.title': 'Sobre mí',
    'about.skills': 'Habilidades',
    'about.technologies': 'Tecnologías',
    'about.education': 'Educación',
    'about.university': 'Universidad',
    'about.location': 'Ubicación',
    'about.awards': 'Reconocimientos y premios',
    'about.viewCV': 'Ver CV',

    // Contact page
    'contact.title': 'Contacto',
    'contact.subtitle': 'Ponte en Contacto',
    'contact.description': '¿Tienes un proyecto en mente o simplemente quieres saludar? Me encantaría saber de ti.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo electrónico',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar Mensaje',
    'contact.sending': 'Enviando...',
    'contact.success': '¡Mensaje enviado exitosamente!',
    'contact.socialLinks': 'Redes Sociales',
    'contact.findMe': 'Encuéntrame en estas plataformas o contáctame directamente.',
    'contact.emailMe': 'Escríbeme',

    // Developer info
    'developer.title': 'Desarrollador Full Stack | Desarrollador de Videojuegos Junior',
    'developer.biography': 'Mi nombre es Camilo. Tengo experiencia programando mecánicas y sistemas de videojuegos, así como desarrollando aplicaciones web full-stack. Soy competente en el uso de varios patrones de diseño, como el patrón singleton y programación orientada a objetos.\n\nMe apasiona crear experiencias interactivas que involucren a los usuarios, ya sea a través de videojuegos inmersivos o aplicaciones web intuitivas. Mi formación en ciencias de la computación me da una base sólida en algoritmos, estructuras de datos y arquitectura de software.',
    'developer.skills.gameDev': 'Desarrollo de Videojuegos',
    'developer.skills.vrDev': 'Desarrollo VR',
    'developer.skills.webDev': 'Desarrollo Web',
    'developer.skills.designPatterns': 'Patrones de Diseño',
    'developer.skills.oop': 'Programación Orientada a Objetos',
    'developer.skills.fullstack': 'Desarrollo Full-Stack',
    'developer.education.degree': 'Ingeniería de Sistemas y Computación',
    'developer.education.university': 'Universidad Nacional de Colombia',

    // Experiencia
    'experience.intern.title': 'Becario',
    'experience.intern.date': 'jul. 2024 - ene. 2026',
    'experience.intern.desc': 'Vinculación académica integral con el Departamento de Ingeniería de Sistemas e Industrial, enfocada en el apoyo a la docencia y el desarrollo tecnológico educativo.',
    'experience.junior.title': 'Ingeniero de software junior',
    'experience.junior.date': 'feb. 2026 - actualidad',
    'experience.junior.desc': 'Desarrollador Junior Web – Unidad de Informática (FCE) Desarrollo y mantenimiento de aplicativos web internos para optimizar procesos administrativos y académicos de la Facultad de Ciencias Económicas.',

    // Common
    'common.repo': 'Repo',
    'common.viewCV': 'Ver CV',

    // Footer
    'footer.navigation': 'Navegación',
    'footer.connect': 'Redes sociales',
    'footer.rights': 'Todos los derechos reservados.',

    // Project Detail
    'project.backToProjects': 'Volver a Proyectos',
    'project.viewRepo': 'Ver Repositorio',
    'project.watchDemo': 'Ver Video Demo',
    'project.fortniteIsland': 'Isla de Fortnite',
    'AI Development': 'Desarrollo AI',
    'VR Development': 'Desarrollo VR',
    'Game Development': 'Desarrollo de Videojuegos',
    'Finalista de la Hackathon de Innovación en Sistemas de Alerta Temprana Comunitarios de Bajo Costo': 'Finalista de la Hackathon de Innovación en Sistemas de Alerta Temprana Comunitarios de Bajo Costo',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('es');

  const t = useCallback((key: string): string => {
    return translations[language][key] || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
