import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { MediaImage, MediaVideo } from '../data/mediaLibrary';
import { localizeMediaImages, localizeMediaVideo, localizeMediaVideos } from '../lib/mediaLocale';
import AnimatedSection from './AnimatedSection';
import AutoPlayVideoCard from './AutoPlayVideoCard';
import InteractiveCard from './InteractiveCard';
import MediaRibbon from './MediaRibbon';
import { cn } from '../lib/utils';

interface ImmersiveMediaShowcaseProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  heroVideo: MediaVideo;
  sideVideos?: MediaVideo[];
  images: MediaImage[];
  cta?: {
    label: string;
    to: string;
  };
  className?: string;
}

const ImmersiveMediaShowcase = ({
  eyebrow,
  title,
  description,
  heroVideo,
  sideVideos = [],
  images,
  cta,
  className,
}: ImmersiveMediaShowcaseProps) => {
  const { i18n } = useTranslation();
  const localizedImages = localizeMediaImages(images, i18n.language);
  const localizedHeroVideo = localizeMediaVideo(heroVideo, i18n.language);
  const localizedSideVideos = localizeMediaVideos(sideVideos, i18n.language);
  const featuredImages = localizedImages.slice(0, 4);
  const ribbonImages = localizedImages.slice(4).length > 0 ? localizedImages.slice(4) : localizedImages;
  const hasHeader = Boolean(eyebrow || title || description || cta);

  return (
    <section className={cn('relative overflow-hidden py-16 sm:py-20 lg:py-24', className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_25%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {hasHeader && (
          <AnimatedSection className="max-w-3xl">
            {eyebrow && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3.5 py-1.5 text-xs text-yellow-300 sm:mb-4 sm:px-4 sm:py-2 sm:text-sm">
                <Sparkles size={16} />
                <span>{eyebrow}</span>
              </div>
            )}
            {title && (
              <h2 className="text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-sm leading-7 text-white/65 sm:mt-5 sm:text-lg sm:leading-8">
                {description}
              </p>
            )}
            {cta && (
              <Link
                to={cta.to}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/50 px-5 py-2.5 text-sm font-semibold text-yellow-300 transition-all hover:bg-yellow-400 hover:text-[#121212] sm:mt-8 sm:px-6 sm:py-3"
              >
                {cta.label}
                <ArrowLeft size={16} />
              </Link>
            )}
          </AnimatedSection>
        )}

        <div className={cn('grid gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]', hasHeader ? 'mt-10 sm:mt-12' : '')}>
          <AnimatedSection animation="slideRight">
            <AutoPlayVideoCard
              video={localizedHeroVideo}
              priority
              className="min-h-[240px] sm:min-h-[360px] lg:min-h-[480px]"
            />
          </AnimatedSection>

          <div className="grid gap-4 sm:gap-6">
            {localizedSideVideos.slice(0, 3).map((video, index) => (
              <AnimatedSection
                key={video.id}
                animation="slideLeft"
                delay={index * 0.08}
              >
                <AutoPlayVideoCard video={video} className="min-h-[132px] sm:min-h-[180px]" />
              </AnimatedSection>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {featuredImages.map((image, index) => (
            <AnimatedSection key={image.id} delay={index * 0.08}>
              <InteractiveCard
                className="group rounded-[18px] border border-white/10 bg-white/5 sm:rounded-[24px]"
                glowColor="rgba(212, 175, 55, 0.16)"
              >
                <div className="media-sheen absolute inset-0 z-10" />
                <div className="relative aspect-[5/4] overflow-hidden rounded-[18px] sm:aspect-[4/3] sm:rounded-[24px]">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div
                    className={cn(
                      'absolute inset-0 bg-gradient-to-br opacity-30 transition-opacity duration-500 group-hover:opacity-0',
                      image.accent
                    )}
                  />
                </div>
              </InteractiveCard>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.15} className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
          <MediaRibbon items={ribbonImages} />
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ImmersiveMediaShowcase;
