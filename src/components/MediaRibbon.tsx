import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import type { MediaImage } from '../data/mediaLibrary';
import { isEnglishLanguage } from '../lib/locale';
import { localizeMediaImages } from '../lib/mediaLocale';
import { cn } from '../lib/utils';

interface MediaRibbonProps {
  items: MediaImage[];
  reverse?: boolean;
  className?: string;
}

const MediaRibbon = ({ items, reverse = false, className }: MediaRibbonProps) => {
  const { i18n } = useTranslation();
  const localizedItems = localizeMediaImages(items, i18n.language);

  if (localizedItems.length === 0) {
    return null;
  }

  const isRtl = !isEnglishLanguage(i18n.language);
  const minimumFrameCount = 8;
  const baseRepeatCount = Math.max(1, Math.ceil(minimumFrameCount / localizedItems.length));
  const baseSequence = Array.from({ length: baseRepeatCount }, (_, repeatIndex) =>
    localizedItems.map((item) => ({
      item,
      repeatIndex,
    }))
  ).flat();
  const loopedItems = [...baseSequence, ...baseSequence];
  const marqueeStyle = {
    '--media-marquee-duration': `${Math.min(72, Math.max(32, baseSequence.length * 4))}s`,
  } as CSSProperties;

  return (
    <div className={cn('media-marquee', className)}>
      <div
        className={cn('media-marquee-track', reverse && 'is-reverse', isRtl && 'is-rtl')}
        style={marqueeStyle}
      >
        {loopedItems.map(({ item, repeatIndex }, index) => (
          <div
            key={`${item.id}-${repeatIndex}-${index}`}
            className="group relative mx-1.5 w-[168px] shrink-0 overflow-hidden rounded-[18px] border border-white/10 bg-white/5 sm:mx-2 sm:w-[220px] sm:rounded-[22px] lg:w-[280px]"
          >
            <div className="media-sheen absolute inset-0 z-10" />
            <img
              src={item.src}
              alt={item.title}
              className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div
              className={cn(
                'absolute inset-0 bg-gradient-to-br opacity-30 transition-opacity duration-500 group-hover:opacity-0',
                item.accent
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaRibbon;
