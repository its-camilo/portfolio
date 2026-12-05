import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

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
    'experience.junior.date': 'Feb. 2026 - Present',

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

    // Developer extra
    'developer.education.semester': '8th semester',
    'developer.skills.java': 'Java',
    'developer.skills.python': 'Python',
    'developer.skills.aiMcps': 'AI & MCPs',

    // Experience (current role and team)
    'experience.junior.title': 'Software Engineer at UIFCE',
    'experience.junior.desc': 'Software Engineer at UIFCE (Informatics Unit, Faculty of Economic Sciences). Development and maintenance of internal web applications to optimize administrative and academic processes of the faculty.',
    'experience.team.title': 'GSSC x COLOMBIA 2027 team',
    'experience.team.date': 'Final in Seoul, May 2027',
    'experience.team.desc': 'Built the UNAL Intelligent Assistant together with Yony Chaparro as part of the GSSC x COLOMBIA 2027 team.',

    // Hero availability
    'home.availability': 'Open to internships 2027-1',

    // Project detail
    'project.viewLive': 'View site',

    // Accessibility labels
    'nav.openMenu': 'Open menu',
    'theme.switchToLight': 'Switch to light mode',
    'theme.switchToDark': 'Switch to dark mode',

    // 404
    'notFound.title': 'Page Not Found',
    'notFound.text': "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
    'notFound.button': 'Return to Home',

    // SEO per route
    'seo.home.title': 'Camilo Lagos — Full-Stack & Game Developer',
    'seo.home.description': 'Camilo Lagos, Full Stack Developer and Junior Game Developer. Systems Engineering student at UNAL and Software Engineer at UIFCE. Open to internships 2027-1.',
    'seo.portfolio.title': 'Projects: games, web and AI — Camilo Lagos',
    'seo.portfolio.description': 'Projects by Camilo Lagos: video games in Unity and Unreal, web applications with React and Next.js, and AI and MCP tools. Live demos and repositories when available.',
    'seo.about.title': 'About — Camilo Lagos, Systems Engineering at UNAL',
    'seo.about.description': 'Education, current role, skills and experience of Camilo Lagos: Systems and Computer Engineering at UNAL, Software Engineer at UIFCE and the GSSC x COLOMBIA 2027 team.',
    'seo.contact.title': 'Contact for internships and projects — Camilo Lagos',
    'seo.contact.description': 'Get in touch with Camilo Lagos by email, GitHub, LinkedIn or X for internship opportunities, collaborations and game or web development projects.',
    'seo.notFound.title': 'Page not found — Camilo Lagos',
    'seo.notFound.description': 'The page you are looking for does not exist. Return to the homepage to keep browsing the portfolio.',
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
    'experience.junior.date': 'feb. 2026 - actualidad',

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

    // Developer extra
    'developer.education.semester': '8.º semestre',
    'developer.skills.java': 'Java',
    'developer.skills.python': 'Python',
    'developer.skills.aiMcps': 'IA y MCPs',

    // Experiencia (cargo actual y equipo)
    'experience.junior.title': 'Ingeniero de software en la UIFCE',
    'experience.junior.desc': 'Ingeniero de software en la UIFCE (Unidad de Informática, Facultad de Ciencias Económicas). Desarrollo y mantenimiento de aplicativos web internos para optimizar procesos administrativos y académicos de la facultad.',
    'experience.team.title': 'Equipo GSSC x COLOMBIA 2027',
    'experience.team.date': 'Final en Seúl, mayo 2027',
    'experience.team.desc': 'Desarrollo del Asistente Inteligente UNAL junto con Yony Chaparro, dentro del equipo GSSC x COLOMBIA 2027.',

    // Disponibilidad en el hero
    'home.availability': 'Buscando prácticas 2027-1',

    // Detalle de proyecto
    'project.viewLive': 'Ver sitio',

    // Etiquetas de accesibilidad
    'nav.openMenu': 'Abrir menú',
    'theme.switchToLight': 'Cambiar a modo claro',
    'theme.switchToDark': 'Cambiar a modo oscuro',

    // 404
    'notFound.title': 'Página no encontrada',
    'notFound.text': 'La página que buscas no existe o fue movida. Te llevamos de vuelta al inicio.',
    'notFound.button': 'Volver al inicio',

    // SEO por ruta
    'seo.home.title': 'Camilo Lagos — Desarrollador Full Stack y de Videojuegos',
    'seo.home.description': 'Camilo Lagos, Desarrollador Full Stack y de Videojuegos Junior. Ingeniería de Sistemas en la UNAL e ingeniero de software en la UIFCE. Buscando prácticas 2027-1.',
    'seo.portfolio.title': 'Proyectos: videojuegos, web e IA — Camilo Lagos',
    'seo.portfolio.description': 'Proyectos de Camilo Lagos: videojuegos en Unity y Unreal, aplicaciones web con React y Next.js, y herramientas de IA y MCP. Demos en vivo y repositorios cuando están disponibles.',
    'seo.about.title': 'Sobre mí — Camilo Lagos, Ingeniería de Sistemas en la UNAL',
    'seo.about.description': 'Formación, rol actual, habilidades y experiencia de Camilo Lagos: Ingeniería de Sistemas y Computación en la UNAL, ingeniero de software en la UIFCE y equipo GSSC x COLOMBIA 2027.',
    'seo.contact.title': 'Contacto para prácticas y proyectos — Camilo Lagos',
    'seo.contact.description': 'Contacta a Camilo Lagos por correo, GitHub, LinkedIn o X para prácticas, colaboraciones y proyectos de desarrollo de videojuegos o web.',
    'seo.notFound.title': 'Página no encontrada — Camilo Lagos',
    'seo.notFound.description': 'La página que buscas no existe. Vuelve al inicio para seguir explorando el portafolio.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('es');

  // Keep <html lang> in sync with the active language (S4).
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
