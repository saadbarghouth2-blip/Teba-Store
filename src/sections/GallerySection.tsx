import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { id: 1, src: '/images/gallery-1.jpg', alt: 'Women\'s Hall' },
  { id: 2, src: '/images/gallery-2.jpg', alt: 'Men\'s Hall' },
  { id: 3, src: '/images/gallery-3.jpg', alt: 'Stage Decoration' },
  { id: 4, src: '/images/gallery-4.jpg', alt: 'Dining Area' },
  { id: 5, src: '/images/gallery-5.jpg', alt: 'Entrance' },
  { id: 6, src: '/images/gallery-6.jpg', alt: 'Outdoor Area' },
];

const GallerySection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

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

  const openImage = (index: number) => {
    setSelectedImage(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + galleryImages.length) % galleryImages.length
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section-container z-40"
    >
      <GlassCard ref={cardRef} className="max-w-6xl mx-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-white/70 text-lg">{t('gallery.subtitle')}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="gallery-image aspect-square cursor-pointer"
              onClick={() => openImage(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </GlassCard>

      <Dialog open={selectedImage !== null} onOpenChange={closeImage}>
        <DialogContent className="max-w-5xl bg-black/95 border-gold/30 p-0">
          <button
            onClick={closeImage}
            className="absolute top-4 right-4 z-50 text-white/70 hover:text-white transition-colors"
          >
            <X size={32} />
          </button>

          {selectedImage !== null && (
            <div className="relative">
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
              >
                <ChevronLeft size={48} />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
              >
                <ChevronRight size={48} />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GallerySection;
