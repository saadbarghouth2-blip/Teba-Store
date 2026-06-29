import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Play, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const videos = [
  { id: 1, thumbnail: '/images/video-thumb-1.jpg', title: 'حفل زفاف فاخر', url: '/videos/video-1.mp4' },
  { id: 2, thumbnail: '/images/video-thumb-2.jpg', title: 'قسم النساء', url: '/videos/video-2.mp4' },
  { id: 3, thumbnail: '/images/video-thumb-3.jpg', title: 'قسم الرجال', url: '/videos/video-3.mp4' },
  { id: 4, thumbnail: '/images/video-thumb-4.jpg', title: 'البوفيه والضيافة', url: '/videos/video-4.mp4' },
];

const VideosSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;

    if (!section || !card) return;

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1,
      },
    });

    scrollTl
      .fromTo(
        card,
        { y: '100vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none', duration: 0.3 }
      )
      .to(card, {
        y: '-50vh',
        opacity: 0,
        ease: 'none',
        duration: 0.3,
      });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const openVideo = (url: string) => {
    setSelectedVideo(url);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <section
      ref={sectionRef}
      id="videos"
      className="section-container z-50"
    >
      <GlassCard ref={cardRef} className="max-w-6xl mx-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4">
            {t('videos.title')}
          </h2>
          <p className="text-white/70 text-lg">{t('videos.subtitle')}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="video-thumbnail aspect-video"
              onClick={() => openVideo(video.url)}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="play-button">
                <Play size={32} fill="currentColor" className="ml-1" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium">{video.title}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <Dialog open={!!selectedVideo} onOpenChange={closeVideo}>
        <DialogContent className="max-w-5xl bg-black/95 border-gold/30 p-0">
          <button
            onClick={closeVideo}
            className="absolute top-4 right-4 z-50 text-white/70 hover:text-white transition-colors"
          >
            <X size={32} />
          </button>

          {selectedVideo && (
            <video
              src={selectedVideo}
              controls
              autoPlay
              className="w-full h-auto max-h-[80vh]"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default VideosSection;
