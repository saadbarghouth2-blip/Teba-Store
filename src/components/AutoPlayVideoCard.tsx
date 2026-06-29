import { useEffect, useRef, useState } from 'react';
import { Play, VolumeX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { MediaVideo } from '../data/mediaLibrary';
import { pickLocalized } from '../lib/locale';
import { localizeMediaVideo } from '../lib/mediaLocale';
import { cn } from '../lib/utils';

interface AutoPlayVideoCardProps {
  video: MediaVideo;
  className?: string;
  overlayClassName?: string;
  priority?: boolean;
  showMeta?: boolean;
  onClick?: () => void;
}

const AutoPlayVideoCard = ({
  video,
  className,
  overlayClassName,
  priority = false,
  showMeta = false,
  onClick,
}: AutoPlayVideoCardProps) => {
  const { i18n } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(priority);
  const localizedVideo = localizeMediaVideo(video, i18n.language);
  const shouldLoadVideo = isVisible || priority;
  const labels = pickLocalized(i18n.language, {
    ar: {
      active: 'تشغيل تلقائي',
      standby: 'في الانتظار',
      moment: 'لحظة سينمائية',
    },
    en: {
      active: 'Autoplay Active',
      standby: 'Standby',
      moment: 'Cinematic Moment',
    },
  });

  useEffect(() => {
    const current = videoRef.current;
    if (!current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(current);

    return () => {
      observer.disconnect();
      current.pause();
    };
  }, []);

  useEffect(() => {
    const current = videoRef.current;
    if (!current) return;

    current.muted = true;
    current.playsInline = true;
    current.setAttribute('playsinline', 'true');
    current.setAttribute('webkit-playsinline', 'true');
    current.playbackRate = 0.9;

    if (!shouldLoadVideo) {
      current.pause();
      return;
    }

    const attemptPlayback = () => {
      current.play().catch(() => {});
    };

    current.load();

    if (current.readyState >= 2) {
      attemptPlayback();
      return;
    }

    current.addEventListener('loadeddata', attemptPlayback, { once: true });

    return () => {
      current.removeEventListener('loadeddata', attemptPlayback);
    };
  }, [shouldLoadVideo, localizedVideo.src]);

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-[22px] border border-white/10 bg-white/5 shadow-[0_24px_56px_rgba(0,0,0,0.32)] sm:rounded-[28px]',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      <div className="absolute inset-0 media-grid-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <video
        ref={videoRef}
        autoPlay={shouldLoadVideo}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : shouldLoadVideo ? 'metadata' : 'none'}
        poster={localizedVideo.posterSrc}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      >
        {shouldLoadVideo && <source src={localizedVideo.src} type="video/mp4" />}
      </video>

      <div
        className={cn(
          'absolute inset-0 transition-colors duration-500',
          showMeta ? 'bg-gradient-to-t from-[#050505] via-black/20 to-black/45' : 'bg-black/10 group-hover:bg-black/0',
          overlayClassName
        )}
      />
      <div className="media-sheen absolute inset-0" />

      <div className="absolute right-3 top-3 flex items-center gap-1.5 sm:right-4 sm:top-4 sm:gap-2">
        <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.26em] text-white/80 backdrop-blur-md sm:px-3 sm:text-[10px] sm:tracking-[0.32em]">
          {localizedVideo.badge}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/75 backdrop-blur-md sm:h-10 sm:w-10">
          <VolumeX size={16} />
        </span>
      </div>

      <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] text-white/70 backdrop-blur-md sm:left-4 sm:top-4 sm:px-3 sm:text-[11px]">
        {isVisible ? labels.active : labels.standby}
      </div>

      {showMeta && (
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <div className="flex items-end justify-between gap-3 sm:gap-4">
            <div>
              <p className="mb-1.5 text-[10px] uppercase tracking-[0.28em] text-white/45 sm:mb-2 sm:text-xs sm:tracking-[0.35em]">
                {labels.moment}
              </p>
              <h3 className="text-lg font-semibold text-white sm:text-2xl">
                {localizedVideo.title}
              </h3>
              <p className="mt-1 max-w-xl text-xs leading-5 text-white/70 sm:mt-2 sm:text-sm sm:leading-6">
                {localizedVideo.subtitle}
              </p>
            </div>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:bg-yellow-400 group-hover:text-[#101010] sm:h-12 sm:w-12">
              <Play size={18} className="translate-x-[1px] fill-current" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutoPlayVideoCard;
