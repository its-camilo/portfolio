import { motion } from 'framer-motion';
import { developerInfo, getDeveloperBiography, getDeveloperTitle } from '@/data/developer';
import { getFeaturedProjects } from '@/data/projects';
import { useLanguage } from '@/contexts/LanguageContext';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import TextType from '@/components/ui/TextType/TextType';
import RotatingText from '@/components/ui/RotatingText/RotatingText';
import DecryptedText from '@/components/ui/DecryptedText/DecryptedText';
import LogoLoop, { type LogoItem } from '@/components/ui/LogoLoop/LogoLoop';
import { SEOHead } from '@/components/seo/SEOHead';
import { ArrowRight, Github, Linkedin, FileText, ExternalLink, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollStack, { ScrollStackItem } from '@/components/ui/ScrollStack/ScrollStack';
import { useIsMobile } from '@/hooks/use-mobile';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

/**
 * Fixed technology stack shown in the Logo Loop. Not derived from
 * developerInfo.technologies, which omits Java and Python.
 * invertOnDark: monochrome logos that would be invisible on the dark background.
 */
const TECH_STACK: { name: string; file: string; invertOnDark?: boolean }[] = [
  { name: 'JavaScript', file: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', file: 'typescript/typescript-original.svg' },
  { name: 'React', file: 'react/react-original.svg' },
  { name: 'Angular', file: 'angular/angular-original.svg' },
  { name: 'Next.js', file: 'nextjs/nextjs-original.svg', invertOnDark: true },
  { name: 'Python', file: 'python/python-original.svg' },
  { name: 'Java', file: 'java/java-original.svg' },
  { name: 'C#', file: 'csharp/csharp-original.svg' },
  { name: 'C++', file: 'cplusplus/cplusplus-original.svg' },
  { name: 'Unity', file: 'unity/unity-original.svg' },
  { name: 'Unreal Engine', file: 'unrealengine/unrealengine-original.svg', invertOnDark: true },
  { name: 'Supabase', file: 'supabase/supabase-original.svg' },
  { name: 'Git', file: 'git/git-original.svg' },
  { name: 'GitHub', file: 'github/github-original.svg', invertOnDark: true },
];

const TECH_LOGOS: LogoItem[] = TECH_STACK.map(({ name, file, invertOnDark }) => ({
  node: (
    <img
      src={`${DEVICON_BASE}/${file}`}
      alt={name}
      title={name}
      loading="lazy"
      className={invertOnDark ? 'h-7 w-auto dark:invert' : 'h-7 w-auto'}
    />
  ),
  title: name,
  ariaLabel: name,
}));

const HERO_ROLES = [
  'Game Developer',
  'Full-Stack Developer',
  'Systems Engineering Student @ UNAL',
  'Unity & Unreal',
];

/**
 * Homepage with Apple-inspired design - Hero, Technologies, Featured Projects
 */
export default function Home() {
  const {
    t,
    language
  } = useLanguage();
  const featuredProjects = getFeaturedProjects();
  const isMobile = useIsMobile();
  return <>
      <SEOHead title={t('seo.home.title')} description={t('seo.home.description')} />
      
      <div className="min-h-screen relative">
        {/* Hero Section - Apple Style */}
        <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
          
          {/* Floating Orbs - Decorative - Only on Desktop for Performance */}
          {!isMobile && <>
            <motion.div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1]
            }} transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }} />
            <motion.div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" animate={{
              x: [0, -20, 0],
              y: [0, 30, 0],
              scale: [1.1, 1, 1.1]
            }} transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }} />
          </>}
          
          {/* Hero Content */}
          <div className="relative z-10 px-6 py-32 max-w-4xl mx-auto text-center">
            <motion.div className="space-y-8" initial={{
            opacity: 0,
            y: 40
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 1,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}>
              {/* Badge */}
              <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
              WebkitBackdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.18), inset 0 1.5px 1.5px 0 rgba(255,255,255,0.18)',
              border: '1px solid rgba(255, 255, 255, 0.18)'
            }}>
                
                <span className="text-sm font-medium text-foreground">{getDeveloperTitle(language)}</span>
              </motion.div>

              {/* Main Title */}
              <motion.h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.3
            }}>
                <TextType
                  text={developerInfo.name}
                  typingSpeed={75}
                  pauseDuration={1500}
                  showCursor={true}
                  cursorCharacter="|"
                  loop={false}
                />
              </motion.h1>

              {/* Subtitle */}
              <motion.p className="text-lg md:text-xl font-normal text-muted-foreground max-w-2xl mx-auto text-balance" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.4
            }}>
                {t('developer.education.university')}<br />{t('developer.education.degree')} · {t('developer.education.semester')}
              </motion.p>

              {/* Availability for internships */}
              <motion.p className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary" initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: 0.8,
              delay: 0.35
            }}>
                <span className="size-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                {t('home.availability')}
              </motion.p>

              {/* Rotating roles */}
              <motion.div className="h-9 md:h-10 flex items-center justify-center text-lg md:text-xl font-semibold text-primary" initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: 0.8,
              delay: 0.45
            }}>
                <RotatingText
                  texts={HERO_ROLES}
                  rotationInterval={2600}
                  staggerDuration={0.02}
                  staggerFrom="last"
                  mainClassName="overflow-hidden justify-center"
                  splitLevelClassName="overflow-hidden"
                />
              </motion.div>

              {/* CTA Buttons - Apple Style */}
              <motion.div className="flex flex-wrap items-center justify-center gap-4 pt-4" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.5
            }}>
                {developerInfo.cvUrl && <a href={developerInfo.cvUrl} target="_blank" rel="noopener noreferrer" className="apple-btn inline-flex items-center gap-2">
                    <FileText className="size-4" />
                    {t('common.viewCV')}
                  </a>}
                <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-foreground font-medium transition-all duration-300 hover:scale-105" style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
                  WebkitBackdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.18), inset 0 1.5px 1.5px 0 rgba(255,255,255,0.18)',
                  border: '1px solid rgba(255, 255, 255, 0.18)'
                }}>
                  {t('home.viewAllProjects')}
                  <ArrowRight className="size-4" />
                </Link>
              </motion.div>

              {/* Tagline - plays once when it enters the viewport */}
              <motion.p className="text-base md:text-lg font-normal text-muted-foreground max-w-2xl mx-auto text-balance" initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: 0.8,
              delay: 0.7
            }}>
                <DecryptedText
                  text={developerInfo.heroIntroduction}
                  animateOn="view"
                  speed={45}
                  maxIterations={12}
                  sequential
                  revealDirection="start"
                  useOriginalCharsOnly
                  characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
                />
              </motion.p>

              {/* Social Links - Minimal Pills */}
              <motion.div className="flex flex-wrap items-center justify-center gap-3 pt-8" initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: 0.8,
              delay: 0.6
            }}>
                {developerInfo.socialLinks.github && <a href={developerInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-300 text-sm font-medium">
                    <Github className="size-4" />
                    <span>GitHub</span>
                  </a>}
                {developerInfo.socialLinks.linkedin && <a href={developerInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-300 text-sm font-medium">
                    <Linkedin className="size-4" />
                    <span>LinkedIn</span>
                  </a>}
                {developerInfo.socialLinks.itchio && <a href={developerInfo.socialLinks.itchio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-300 text-sm font-medium">
                    <ExternalLink className="size-4" />
                    <span>Itch.io</span>
                  </a>}
                {developerInfo.socialLinks.googlePlay && <a href={developerInfo.socialLinks.googlePlay} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-300 text-sm font-medium">
                    <ExternalLink className="size-4" />
                    <span>Google Play</span>
                  </a>}
                {developerInfo.socialLinks.metaStore && <a href={developerInfo.socialLinks.metaStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-300 text-sm font-medium">
                    <ExternalLink className="size-4" />
                    <span>Meta Store</span>
                  </a>}
              </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div className="absolute bottom-12 left-1/2 -translate-x-1/2" initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 1.2,
            duration: 0.8
          }}>
              <ScrollIndicator />
            </motion.div>
          </div>
        </section>

        {/* About Section - Clean & Minimal */}
        <section className="relative py-2 md:py-4 px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <ScrollReveal>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
                  {t('home.aboutMe')}
                </h2>
                <p className="text-lg md:text-xl font-normal leading-relaxed text-muted-foreground text-balance">
                  {getDeveloperBiography(language)[0]}
                </p>
                <Link to="/about" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group">
                  <span>{t('home.learnMore')}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Experience Section */}
        <section className="relative py-10 md:py-12 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <ScrollReveal>
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                  {t('home.experience')}
                </h2>
              </div>
            </ScrollReveal>
            
            <div className="relative min-h-[500px]">
              <ScrollStack 
                useWindowScroll={true} 
                itemDistance={20} 
                itemStackDistance={30}
                rotationAmount={0}
                blurAmount={2}
                className="h-full"
                stackPosition="40%"
              >
                <ScrollStackItem>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-primary font-medium">
                      <Briefcase className="size-4" />
                      <span className="text-sm opacity-80">{t('experience.intern.date')}</span>
                    </div>
                    <h3 className="text-2xl font-semibold">{t('experience.intern.title')}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t('experience.intern.desc')}
                    </p>
                  </div>
                </ScrollStackItem>
                <ScrollStackItem>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-primary font-medium">
                      <Briefcase className="size-4" />
                      <span className="text-sm opacity-80">{t('experience.junior.date')}</span>
                    </div>
                    <h3 className="text-2xl font-semibold">{t('experience.junior.title')}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t('experience.junior.desc')}
                    </p>
                  </div>
                </ScrollStackItem>
                <ScrollStackItem>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-primary font-medium">
                      <Briefcase className="size-4" />
                      <span className="text-sm opacity-80">{t('experience.team.date')}</span>
                    </div>
                    <h3 className="text-2xl font-semibold">{t('experience.team.title')}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t('experience.team.desc')}
                    </p>
                  </div>
                </ScrollStackItem>
              </ScrollStack>
            </div>
          </div>
        </section>

        {/* Technologies Section - Grid of Pills */}
        <section className="relative py-10 md:py-12 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <ScrollReveal>
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                  {t('home.technologies')}
                </h2>
                <p className="text-muted-foreground">{t('home.technologiesSubtitle')}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <LogoLoop
                logos={TECH_LOGOS}
                speed={60}
                direction="left"
                logoHeight={28}
                gap={56}
                pauseOnHover
                fadeOut
                ariaLabel={t('home.technologies')}
              />
            </ScrollReveal>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="relative py-10 md:py-12">
          <ScrollReveal>
            <div className="text-center mb-12 space-y-4 px-6">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
                {t('home.featuredProjects')}
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                {t('home.selectionOfWork')}
              </p>
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 max-w-6xl mx-auto">
            {featuredProjects.map((project, index) => <motion.div key={project.id} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <ProjectCard project={project} index={index} />
              </motion.div>)}
          </div>

          {/* View All Link */}
          <ScrollReveal delay={0.4}>
            <div className="flex justify-center mt-16 px-6">
              <Link to="/portfolio" className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-foreground font-medium transition-all duration-300 hover:scale-105" style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
                WebkitBackdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.18), inset 0 1.5px 1.5px 0 rgba(255,255,255,0.18)',
                border: '1px solid rgba(255, 255, 255, 0.18)'
              }}>
                <span>{t('home.viewAllProjects')}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </>;
}
