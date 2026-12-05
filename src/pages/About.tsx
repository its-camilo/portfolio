import { motion } from 'framer-motion';
import { Github, Linkedin, ExternalLink, FileText } from 'lucide-react';
import { developerInfo, getDeveloperBiography, getDeveloperTitle } from '@/data/developer';
import { useLanguage } from '@/contexts/LanguageContext';
import { TechBadge } from '@/components/ui/TechBadge';
import LogoLoop from '@/components/ui/LogoLoop/LogoLoop';
import { logoForTech, type TechLogo } from '@/data/techLogos';
import TextType from '@/components/ui/TextType/TextType';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';

// Logos for the developer's technologies; names without a devicon logo are dropped.
const aboutTechLogos = developerInfo.technologies
  .map((tech) => logoForTech(tech))
  .filter((logo): logo is TechLogo => logo !== undefined);

/**
 * About page with developer biography and skills
 */
export default function About() {
  const { t, language } = useLanguage();

  return (
    <>
      <SEOHead
        title={t('seo.about.title')}
        description={t('seo.about.description')}
      />
      
      <div className="min-h-screen relative">
        {/* Hero Section */}
        <section className="py-12 md:py-16 px-6 lg:px-8 border-b border-border">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0.8, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4">
                <TextType
                  key={t('about.title')}
                  text={t('about.title')}
                  typingSpeed={75}
                  pauseDuration={1500}
                  showCursor={true}
                  cursorCharacter="|"
                  loop={false}
                />
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
                {getDeveloperTitle(language)}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Biography Section */}
        <section className="py-12 md:py-16 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Biography and Info */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0.8, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {/* Name and Title */}
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                    {developerInfo.name}
                  </h2>
                  <p className="text-lg text-muted-foreground font-light tracking-wide">
                    {getDeveloperTitle(language)}
                  </p>
                </div>

                <Separator />

                {/* Biography */}
                <div className="space-y-4">
                  {getDeveloperBiography(language).map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base md:text-lg font-light leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <Separator />

                {/* Skills */}
                <div className="space-y-4">
                  <h3 className="text-lg font-light tracking-wide">{t('about.skills')}</h3>
                  <div className="flex flex-wrap gap-2">
                    {['developer.skills.gameDev', 'developer.skills.vrDev', 'developer.skills.webDev', 'developer.skills.designPatterns', 'developer.skills.oop', 'developer.skills.fullstack', 'developer.skills.java', 'developer.skills.python', 'developer.skills.aiMcps'].map((skillKey) => (
                      <TechBadge key={skillKey} name={t(skillKey)} variant="outline" size="sm" />
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="space-y-4">
                  <h3 className="text-lg font-light tracking-wide">{t('about.technologies')}</h3>
                  <LogoLoop
                    logos={aboutTechLogos}
                    speed={60}
                    direction="left"
                    logoHeight={28}
                    gap={56}
                    pauseOnHover
                    fadeOut
                    ariaLabel={t('about.technologies')}
                  />
                </div>

                {/* Awards */}
                <div className="space-y-4">
                  <h3 className="text-lg font-light tracking-wide">{t('about.awards')}</h3>
                  <div className="flex flex-wrap gap-2">
                    {developerInfo.awards.map((award) => (
                      <TechBadge key={award} name={t(award)} size="sm" />
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="pt-4 space-y-2">
                  <div className="text-sm font-light tracking-wide">
                    <span className="text-muted-foreground">{t('about.education')}: </span>
                    <span className="text-foreground">
                      {t('developer.education.degree')} · {t('developer.education.semester')}
                    </span>
                  </div>
                  <div className="text-sm font-light tracking-wide">
                    <span className="text-muted-foreground">{t('about.university')}: </span>
                    <span className="text-foreground">
                      {t('developer.education.university')}
                    </span>
                  </div>
                  <div className="text-sm font-light tracking-wide">
                    <span className="text-muted-foreground">{t('about.location')}: </span>
                    <span className="text-foreground">{developerInfo.location}</span>
                  </div>
                </div>

                {/* CV Button */}
                {developerInfo.cvUrl && (
                  <div className="pt-4">
                    <a
                      href={developerInfo.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light backdrop-blur-xl bg-white/10 border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_16px_rgba(0,0,0,0.1)] hover:bg-white/15 hover:border-white/30 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_24px_rgba(0,0,0,0.15)] transition-all duration-300"
                    >
                      <FileText className="size-5" />
                      {t('about.viewCV')}
                    </a>
                  </div>
                )}
              </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
