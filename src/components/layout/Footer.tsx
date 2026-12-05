import { Github, Linkedin, Mail, FileText, Gamepad2, Smartphone } from 'lucide-react';
import { developerInfo, getDeveloperTitle } from '@/data/developer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { useTheme } from 'next-themes';
import GlassIcons, { type GlassIconsItem } from '@/components/ui/GlassIcons/GlassIcons';
import { XIcon, X_PROFILE_URL } from '@/components/social/XIcon';

/**
 * Apple-inspired minimal footer
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const {
    t,
    language
  } = useLanguage();
  const { resolvedTheme } = useTheme();
  const socialItems: GlassIconsItem[] = [];
  if (developerInfo.socialLinks.github) {
    socialItems.push({ icon: <Github className="size-5" />, label: 'GitHub', href: developerInfo.socialLinks.github, target: '_blank', color: 'blue' });
  }
  if (developerInfo.socialLinks.linkedin) {
    socialItems.push({ icon: <Linkedin className="size-5" />, label: 'LinkedIn', href: developerInfo.socialLinks.linkedin, target: '_blank', color: 'blue' });
  }
  socialItems.push({ icon: <XIcon className="size-5" />, label: 'X', href: X_PROFILE_URL, target: '_blank', color: 'blue' });
  socialItems.push({ icon: <Mail className="size-5" />, label: t('contact.email'), href: `mailto:${developerInfo.email}`, color: 'blue' });
  if (developerInfo.socialLinks.itchio) {
    socialItems.push({ icon: <Gamepad2 className="size-5" />, label: 'Itch.io', href: developerInfo.socialLinks.itchio, target: '_blank', color: 'graphite' });
  }
  if (developerInfo.socialLinks.googlePlay) {
    socialItems.push({ icon: <Smartphone className="size-5" />, label: 'Google Play', href: developerInfo.socialLinks.googlePlay, target: '_blank', color: 'graphite' });
  }
  const footerLinks = [{
    name: t('nav.portfolio'),
    path: '/portfolio'
  }, {
    name: t('nav.about'),
    path: '/about'
  }, {
    name: t('nav.contact'),
    path: '/contact'
  }];
  return <footer className="border-t border-border bg-muted/30">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              {developerInfo.name.split(' ')[0]}
              <span className="text-primary"></span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {getDeveloperTitle(language)}
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              {t('footer.navigation')}
            </h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map(link => <Link key={link.path} to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                  {link.name}
                </Link>)}
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              {t('footer.connect')}
            </h4>
            <GlassIcons
              items={socialItems}
              labels="hover"
              theme={resolvedTheme === 'light' ? 'light' : 'dark'}
              plate="none"
              size={44}
              gap={12}
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {developerInfo.name}. {t('footer.rights')}
          </p>
          {developerInfo.cvUrl && developerInfo.cvUrl !== '#' && <a href={developerInfo.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-full backdrop-blur-xl bg-white/10 border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_16px_rgba(0,0,0,0.1)] hover:bg-white/15 hover:border-white/30 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_24px_rgba(0,0,0,0.15)] transition-all duration-300">
              <FileText className="size-4" />
              <span>{t('common.viewCV')}</span>
            </a>}
        </div>
      </div>
    </footer>;
}