import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft, PlayCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { SEOHead, summarize } from '@/components/seo/SEOHead';
import { logoForTech } from '@/data/techLogos';
import { useLanguage } from '@/contexts/LanguageContext';
import { getProjectBySlug, getLocalizedTitle, getLocalizedDescription } from '@/data/projects';
import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

/**
 * Project detail page with project info and links
 */
export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const isMobile = useIsMobile();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Derived variables (handle undefined project safely)
  const hasMultipleImages = project?.hoverImages && project.hoverImages.length > 1;
  const images = hasMultipleImages ? project.hoverImages! : (project ? [project.coverImage] : []);

  // Auto-advance carousel only when hovering
  useEffect(() => {
    if (!hasMultipleImages || !isHovering) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [hasMultipleImages, images.length, isHovering]);

  // 404 if project not found
  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const title = getLocalizedTitle(project, language);
  const description = getLocalizedDescription(project, language);
  const categoryKey = `category.${project.category}` as const;
  // Videos cannot be used as og:image; fall back to the brand card when there is no poster.
  const seoImage = project.posterImage ?? (/\.(mov|mp4|webm|ogg)$/i.test(project.coverImage) ? undefined : project.coverImage);


  // Map aspectRatio to CSS class
  const getAspectRatioClass = () => {
    switch (project.aspectRatio) {
      case 'portrait':
        return 'aspect-[3/4]';
      case 'square':
        return 'aspect-square';
      case 'landscape':
      default:
        return 'aspect-video';
    }
  };

  return (
    <>
      <SEOHead
        title={`${title} — Camilo Lagos`}
        description={summarize(description)}
        image={seoImage}
        type="article"
        schemaType="CreativeWork"
      />
      
      <div className="min-h-screen pt-8">
        {/* Project Info Section */}
        <section className="max-w-4xl mx-auto px-6 lg:px-8 py-6 md:py-8">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Back link */}
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-4" />
              <span className="text-sm font-light">
                {t('project.backToProjects')}
              </span>
            </Link>

            {/* Title and Category */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
                {title}
              </h1>
              <p className="text-lg text-muted-foreground font-light">
                {t(categoryKey)}
              </p>
            </div>

            <Separator />

            {/* Description */}
            <div className="space-y-4">
              <p className="text-lg md:text-xl font-light leading-relaxed text-foreground">
                {description}
              </p>
            </div>

            {/* Project Image Carousel */}
            <div 
              className="relative w-full md:w-1/2 lg:w-1/3 overflow-hidden rounded-xl bg-muted"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
              >
                {images.map((image, index) => {
                  const isVideo = typeof image === 'string' && /\.(mov|mp4|webm|ogg)$/i.test(image);
                  return isVideo ? (
                    <video
                      key={index}
                      src={image}
                      alt={`${title} - ${index + 1}`}
                      className="w-full h-full object-cover flex-shrink-0"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      key={index}
                      src={image}
                      alt={`${title} - ${index + 1}`}
                      className="w-full h-full object-cover flex-shrink-0"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  );
                })}
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-4">
              <h2 className="text-lg font-light tracking-wide">
                {t('about.technologies')}
              </h2>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {project.technologies.map((tech) => {
                  const logo = logoForTech(tech);
                  return logo ? <span key={tech} className="inline-flex">{logo.node}</span> : null;
                })}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-4 pt-4">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <Github className="size-5" />
                  {t('project.viewRepo')}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <ExternalLink className="size-5" />
                  {t('project.viewLive')}
                </a>
              )}
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <PlayCircle className="size-5" />
                  {t('project.watchDemo')}
                </a>
              )}
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <ExternalLink className="size-5" />
                  Google Play
                </a>
              )}
              {project.metaStoreUrl && (
                <a
                  href={project.metaStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <ExternalLink className="size-5" />
                  Meta Store
                </a>
              )}
              {project.itchUrl && (
                <a
                  href={project.itchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <ExternalLink className="size-5" />
                  Itch.io
                </a>
              )}
              {project.fortniteUrl && (
                <a
                  href={project.fortniteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-light transition-all duration-300 hover:scale-105"
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    background: 'rgba(60,60,60,0.35)',
                    backdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: isMobile ? 'blur(10px) saturate(150%)' : 'blur(40px) saturate(180%)',
                    boxShadow: '0 0.5px 0 0 rgba(255,255,255,0.15) inset, 0 4px 16px rgba(0,0,0,0.15)',
                    border: '0.5px solid rgba(255,255,255,0.18)'
                  }}
                >
                  <ExternalLink className="size-5" />
                  {t('project.fortniteIsland')}
                </a>
              )}
            </div>
          </motion.div>
        </section>

        {/* Bottom spacing */}
        <div className="h-12" />
      </div>
    </>
  );
}
