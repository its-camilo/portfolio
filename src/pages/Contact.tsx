import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, FileText, Gamepad2, Link as LinkIcon, Smartphone, ExternalLink } from 'lucide-react';
import { useTheme } from 'next-themes';
import { developerInfo } from '@/data/developer';
import { useLanguage } from '@/contexts/LanguageContext';
import TextType from '@/components/ui/TextType/TextType';
import StarBorder from '@/components/ui/StarBorder/StarBorder';
import GlassIcons, { type GlassIconsItem } from '@/components/ui/GlassIcons/GlassIcons';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';
import { XIcon, X_PROFILE_URL } from '@/components/social/XIcon';

/**
 * Contact page with social links
 */
export default function Contact() {
  const { t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const glassTheme = resolvedTheme === 'light' ? 'light' : 'dark';

  // Every link that used to be a pill stays in the row, rendered as a glass icon.
  const socialItems: GlassIconsItem[] = [];
  if (developerInfo.socialLinks.github) {
    socialItems.push({ icon: <Github className="size-6" />, label: 'GitHub', href: developerInfo.socialLinks.github, target: '_blank', color: 'blue' });
  }
  if (developerInfo.socialLinks.linkedin) {
    socialItems.push({ icon: <Linkedin className="size-6" />, label: 'LinkedIn', href: developerInfo.socialLinks.linkedin, target: '_blank', color: 'blue' });
  }
  socialItems.push({ icon: <XIcon className="size-6" />, label: 'X', href: X_PROFILE_URL, target: '_blank', color: 'blue' });
  socialItems.push({ icon: <Mail className="size-6" />, label: t('contact.email'), href: `mailto:${developerInfo.email}`, color: 'blue' });
  if (developerInfo.socialLinks.itchio) {
    socialItems.push({ icon: <Gamepad2 className="size-6" />, label: 'Itch.io', href: developerInfo.socialLinks.itchio, target: '_blank', color: 'graphite' });
  }
  if (developerInfo.socialLinks.linktree) {
    socialItems.push({ icon: <LinkIcon className="size-6" />, label: 'Linktree', href: developerInfo.socialLinks.linktree, target: '_blank', color: 'graphite' });
  }
  if (developerInfo.socialLinks.googlePlay) {
    socialItems.push({ icon: <Smartphone className="size-6" />, label: 'Google Play', href: developerInfo.socialLinks.googlePlay, target: '_blank', color: 'graphite' });
  }
  if (developerInfo.socialLinks.metaStore) {
    socialItems.push({ icon: <ExternalLink className="size-6" />, label: 'Meta Store', href: developerInfo.socialLinks.metaStore, target: '_blank', color: 'graphite' });
  }
  if (developerInfo.cvUrl) {
    socialItems.push({ icon: <FileText className="size-6" />, label: t('about.viewCV'), href: developerInfo.cvUrl, target: '_blank', color: 'graphite' });
  }

  return (
    <>
      <SEOHead
        title={t('seo.contact.title')}
        description={t('seo.contact.description')}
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
                  key={t('contact.subtitle')}
                  text={t('contact.subtitle')}
                  typingSpeed={75}
                  pauseDuration={1500}
                  showCursor={true}
                  cursorCharacter="|"
                  loop={false}
                />
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
                {t('contact.description')}
              </p>
              {/* Primary CTA: mailto link, works even if the Formspree form is unavailable */}
              <div className="pt-6">
                <StarBorder
                  as="a"
                  href={`mailto:${developerInfo.email}`}
                  theme={glassTheme}
                  color="hsl(211 100% 60%)"
                  backgroundColor="transparent"
                  radius={999}
                  duration={6}
                  thickness={2}
                  className="!p-0 !rounded-full"
                >
                  <span className="apple-btn inline-flex items-center gap-2">
                    <Mail className="size-4" />
                    {t('contact.emailMe')}
                  </span>
                </StarBorder>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-16 px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">

              {/* Contact Information */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0.8, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                    {t('contact.socialLinks')}
                  </h2>
                  <p className="text-muted-foreground font-light">
                    {t('contact.findMe')}
                  </p>
                </div>

                <Separator />

                {/* Contact Details */}
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-sm bg-accent">
                      <Mail className="size-5 text-muted-foreground" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">
                        {t('contact.email')}
                      </p>
                      <a
                        href={`mailto:${developerInfo.email}`}
                        className="text-base md:text-lg font-light hover:text-muted-foreground transition-colors"
                      >
                        {developerInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-sm bg-accent">
                      <MapPin className="size-5 text-muted-foreground" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">
                        {t('about.location')}
                      </p>
                      <p className="text-base md:text-lg font-light">
                        {developerInfo.location}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Social Links - Glass Icons */}
                <div className="space-y-4">
                  <h3 className="text-lg font-light tracking-wide">{t('contact.socialLinks')}</h3>
                  <GlassIcons
                    items={socialItems}
                    labels="always"
                    theme={glassTheme}
                    plate="none"
                    gap={16}
                  />
                </div>
              </motion.div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-8" />
      </div>
    </>
  );
}
