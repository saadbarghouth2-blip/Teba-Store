import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Grid3X3,
  Images,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import VideoBackground from '../components/VideoBackground';
import AnimatedSection from '../components/AnimatedSection';
import AutoPlayVideoCard from '../components/AutoPlayVideoCard';
import ImmersiveMediaShowcase from '../components/ImmersiveMediaShowcase';
import InteractiveCard from '../components/InteractiveCard';
import MediaRibbon from '../components/MediaRibbon';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { mediaImages, mediaVideos, type MediaImage } from '../data/mediaLibrary';
import { pickLocalized } from '../lib/locale';
import { localizeMediaImages, localizeMediaVideos, type LocalizedMediaImage } from '../lib/mediaLocale';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const editorialSizes = [
  'md:col-span-2 md:row-span-2',
  'md:row-span-2',
  '',
  'md:col-span-2',
  '',
  '',
  'md:row-span-2',
  '',
  'md:col-span-2',
  '',
  '',
  '',
  'md:col-span-2',
];

const Gallery = () => {
  const { i18n } = useTranslation();
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'photos' | 'videos'>('all');
  const [activeCategory, setActiveCategory] = useState<MediaImage['category'] | 'all'>('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const localizedImages = useMemo(() => localizeMediaImages(mediaImages, i18n.language), [i18n.language]);
  const localizedVideos = useMemo(() => localizeMediaVideos(mediaVideos, i18n.language), [i18n.language]);
  const galleryImages = useMemo(
    () => localizedImages.filter((image) => image.category !== 'preview'),
    [localizedImages]
  );
  const galleryHeroVideo = localizedVideos[53] ?? localizedVideos[0];
  const galleryShowcaseHeroVideo = localizedVideos[1] ?? localizedVideos[21] ?? galleryHeroVideo;
  const galleryShowcaseSideVideos = [
    localizedVideos[22],
    localizedVideos[23],
    localizedVideos[24],
  ].filter((video): video is (typeof localizedVideos)[number] => Boolean(video));
  const [lightboxImages, setLightboxImages] = useState<LocalizedMediaImage[]>(galleryImages);

  useEffect(() => {
    setLightboxImages(galleryImages);
  }, [galleryImages]);

  useEffect(() => {
    if (activeCategory === 'preview') {
      setActiveCategory('all');
    }
  }, [activeCategory]);

  useEffect(() => {
    const section = galleryRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll<HTMLElement>('.gallery-reveal');
    if (revealItems.length === 0) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        revealItems,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );
    }, section);

    return () => {
      context.revert();
    };
  }, [activeTab, activeCategory]);

  const content = pickLocalized(i18n.language, {
    ar: {
      heroBadge: 'الرحلة البصرية',
      heroTitle: 'جولة بصرية في القصر',
      heroDescription:
        'دليلك الشامل لاستكشاف الفخامة قبل زيارتك. استمتع بمجموعة رائعة من اللقطات السينمائية والصور الحية التي تنبض بالحياة، لتعيش أجواء الضيافة الملكية في قصر طيبة.',
      stats: [
        { value: `${galleryImages.length}`, label: 'لقطة توثق الجمال والأناقة' },
        { value: `${localizedVideos.length}`, label: 'مشهد متحرك للحظات لا تُنسى' },
        { value: `${galleryImages.length + localizedVideos.length}`, label: 'تفصيلة بصرية في أرجاء القصر' },
      ],
      showcase: {
        eyebrow: 'سحر المكان',
        title: 'لحظات استثنائية في أرقى قاعات الاستقبال',
        description:
          'شاهد عن قرب مدى تناغم الديكورات، وسحر الإضاءة، وفخامة التجهيزات التي تم إعدادها خصيصاً لتليق بضيوفك وتجعل من مناسبتك ذكرى خالدة.',
      },
      modesBadge: 'تصفح المعرض',
      modesTitle: 'استكشف أدق التفاصيل بالطريقة التي تلائمك',
      modesDescription:
        'بإمكانك مشاهدة التغطية السينمائية بأكملها، أو الغوص في تفاصيل التصوير الفوتوغرافي لاستلهام أفكار مناسبتك القادمة.',
      tabs: {
        all: 'التغطية الشاملة',
        photos: 'الصور المختارة',
        videos: 'الفيديوهات السينمائية',
      },
      categories: {
        all: 'الكل',
        exterior: 'الواجهة',
        women: 'قسم السيدات',
        men: 'قسم الرجال',
        decor: 'الديكور',
        dining: 'الضيافة',
        details: 'التفاصيل',
      },
      servicesTitle: 'جولة مبهرة',
      photosTitle: 'عدسة القصر',
      photosDescription: 'استعرض أرقى زوايا التصميم والضيافة، وتخيل كيف سيبدو حفل زفافك أو مناسبتك من خلال عدستنا.',
      videosTitle: 'عدسة سينمائية',
      videosDescription: 'استمتع بحركة انسيابية تنقل إليك المشاعر والأجواء الفخمة داخل قاعاتنا كما لو كنت حاضراً معنا.',
      allTitle: 'الروعة الكاملة',
      allDescription: 'مجموعة مختارة بعناية من الصور والفيديوهات، تنقلك في رحلة فريدة داخل أروقة ومقاصير قصر طيبة.',
      continuousFlow: 'تجربة بصرية ممتدة',
      videoPlayback: 'تشغيل الفيديو',
      conversion: pageConversionThemes.gallery,
    },
    en: {
      heroBadge: 'Visual Journey',
      heroTitle: 'A Visual Tour of the Palace',
      heroDescription:
        'Your comprehensive guide to exploring luxury before your visit. Enjoy a stunning collection of cinematic shots and vivid photography to experience the royal hospitality at Qasr Tayiba.',
      stats: [
        { value: `${galleryImages.length}`, label: 'Captured moments of elegance' },
        { value: `${localizedVideos.length}`, label: 'Cinematic scenes of memory' },
        { value: `${galleryImages.length + localizedVideos.length}`, label: 'Visual details across the palace' },
      ],
      showcase: {
        eyebrow: 'The Venue’s Charm',
        title: 'Exceptional moments in the finest reception halls',
        description:
          'Take a closer look at the harmony of the decor, the magic of the lighting, and the luxurious setups prepared specifically to honor your guests and make your event an immortal memory.',
      },
      modesBadge: 'Browse the Gallery',
      modesTitle: 'Explore the finest details the way you prefer',
      modesDescription:
        'You can watch the complete cinematic coverage, or dive into the photography details to inspire your upcoming event.',
      tabs: {
        all: 'Complete Coverage',
        photos: 'Selected Photos',
        videos: 'Cinematic Videos',
      },
      categories: {
        all: 'All',
        exterior: 'Exterior',
        women: "Women's Section",
        men: "Men's Section",
        decor: 'Decor',
        dining: 'Hospitality',
        details: 'Details',
      },
      servicesTitle: 'A Dazzling Tour',
      photosTitle: 'The Palace Lens',
      photosDescription: 'Browse the finest angles of design and hospitality, and imagine how your wedding or event will look through our lens.',
      videosTitle: 'Cinematic Lens',
      videosDescription: 'Enjoy smooth motion that conveys the emotions and luxurious atmosphere inside our halls as if you were present with us.',
      allTitle: 'Complete Magnificence',
      allDescription: 'A carefully selected collection of photos and videos taking you on a unique journey inside the halls and suites of Qasr Tayiba.',
      continuousFlow: 'Extended Visual Experience',
      videoPlayback: 'Watch Video',
      conversion: {
        tone: 'amber',
        eyebrow: 'Ready for Your Dream Event?',
        title: 'Turn these moments into your own reality',
        description:
          'Experience the pinnacle of luxury and hospitality. Let our team handle every detail of your special night so you can focus on making timeless memories with your loved ones.',
        assuranceTitle: 'Why choose Qasr Tayiba?',
        summary:
          'Every corner of our venue is designed to impress and elevate your celebration to a royal standard.',
        stepsTitle: 'How to begin your journey?',
        ctaTitle: 'Reach out today to secure your preferred date',
        ctaDescription:
          'Our event consultants are ready to answer your questions and help you craft a tailored package for your perfect occasion.',
        highlights: [
          { title: 'A royal atmosphere', description: 'Stunning architecture and lighting designed for unforgettable photography.' },
          { title: 'Flawless service', description: 'Experience the finest catering and hospitality that caters to your every need.' },
          { title: 'Confidence and peace of mind', description: 'Our dedicated team ensures everything runs smoothly from start to finish.' },
        ],
        assurances: [
          'Unparalleled luxury and state-of-the-art facilities.',
          'Specialized attention to detail for both weddings and corporate events.',
          'A seamless booking and planning experience tailored just for you.',
        ],
        steps: [
          { label: '01', title: 'Find Your Inspiration', description: 'Explore our gallery and discover the perfect style for your upcoming event.' },
          { label: '02', title: 'Book a Consultation', description: 'Connect with our team to discuss your vision, requirements, and available dates.' },
          { label: '03', title: 'Celebrate in Grandeur', description: 'Relax and let us turn your dream celebration into a stunning reality.' },
        ],
        primaryAction: { label: 'Start Booking', href: '/booking' },
        secondaryAction: { label: 'Contact Us', href: '/contact' },
      },
    },
  });

  const categories: Array<{ id: MediaImage['category'] | 'all'; label: string }> = [
    { id: 'all', label: content.categories.all },
    { id: 'exterior', label: content.categories.exterior },
    { id: 'women', label: content.categories.women },
    { id: 'men', label: content.categories.men },
    { id: 'decor', label: content.categories.decor },
    { id: 'dining', label: content.categories.dining },
    { id: 'details', label: content.categories.details },
  ];

  const filteredImages =
    activeCategory === 'all'
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory);

  const openImageLightbox = (images: LocalizedMediaImage[], index: number) => {
    setLightboxImages(images);
    setSelectedImage(index);
  };

  const nextImage = () => {
    if (selectedImage === null || lightboxImages.length === 0) return;
    setSelectedImage((selectedImage + 1) % lightboxImages.length);
  };

  const previousImage = () => {
    if (selectedImage === null || lightboxImages.length === 0) return;
    setSelectedImage((selectedImage - 1 + lightboxImages.length) % lightboxImages.length);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#0B0B0B]">
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground
          videoSrc={galleryHeroVideo.src}
          posterSrc={galleryHeroVideo.posterSrc}
          overlayOpacity={0.58}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-16 text-center">
          <AnimatedSection>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <Sparkles size={16} />
              <span>{content.heroBadge}</span>
            </div>
            <h1 className="text-4xl font-bold gold-text sm:text-5xl md:text-6xl lg:text-7xl">
              {content.heroTitle}
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/75">
              {content.heroDescription}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <ImmersiveMediaShowcase
        className="bg-[#0E0E0E]"
        eyebrow={content.showcase.eyebrow}
        title={content.showcase.title}
        description={content.showcase.description}
        heroVideo={galleryShowcaseHeroVideo}
        sideVideos={galleryShowcaseSideVideos}
        images={[
          'mens-hall',
          'womens-hall',
          'palace-exterior',
          'ipmf9395',
          'gxxn6429',
          'gaia3508',
          'cvib8430',
          'abdm7233',
          'cash9638'
        ].map(id => localizedImages.find(img => img.id === id)).filter(Boolean) as typeof localizedImages}
      />

      <section ref={galleryRef} className="bg-[#111111] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10 text-center">
            <div className="mb-4 flex items-center justify-center gap-2 text-yellow-300">
              <Images size={18} />
              <span className="text-sm uppercase tracking-[0.32em]">{content.modesBadge}</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {content.modesTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/60">
              {content.modesDescription}
            </p>
          </AnimatedSection>

          <div className="mb-6 flex flex-wrap justify-center gap-3">
            {[
              { id: 'all', label: content.tabs.all, icon: Grid3X3 },
              { id: 'photos', label: content.tabs.photos, icon: Images },
              { id: 'videos', label: content.tabs.videos, icon: Clapperboard },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'all' | 'photos' | 'videos')}
                className={cn(
                  'flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all',
                  activeTab === tab.id
                    ? 'border-yellow-400 bg-yellow-400 text-[#111111]'
                    : 'border-white/10 bg-white/5 text-white/70 hover:border-yellow-400/40 hover:text-white'
                )}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'photos' && (
            <>
              <AnimatedSection className="mb-8 text-center">
                <h3 className="text-2xl font-bold gold-text">{content.photosTitle}</h3>
                <p className="mt-2 text-white/60">{content.photosDescription}</p>
              </AnimatedSection>
              <div className="mb-8 flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      'rounded-full border px-4 py-2 text-sm transition-all',
                      activeCategory === category.id
                        ? 'border-yellow-400 bg-yellow-400 text-[#111111]'
                        : 'border-white/10 bg-white/5 text-white/65 hover:border-yellow-400/40 hover:text-white'
                    )}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {activeTab === 'all' && (
            <div className="space-y-10">
              <AnimatedSection className="text-center">
                <h3 className="text-2xl font-bold gold-text">{content.allTitle}</h3>
                <p className="mt-2 text-white/60">{content.allDescription}</p>
              </AnimatedSection>

              <div className="grid auto-rows-[160px] grid-cols-1 gap-4 md:auto-rows-[180px] md:grid-cols-2 xl:grid-cols-4">
                {galleryImages.map((image, index) => (
                  <AnimatedSection key={image.id} delay={index * 0.03}>
                    <InteractiveCard
                      className={cn(
                        'gallery-reveal group h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/5',
                        editorialSizes[index] ?? ''
                      )}
                      glowColor="rgba(212, 175, 55, 0.16)"
                    >
                      <button
                        type="button"
                        onClick={() => openImageLightbox(galleryImages, index)}
                        className="relative h-full w-full text-right"
                      >
                        <div className="media-sheen absolute inset-0 z-10" />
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
                      </button>
                    </InteractiveCard>
                  </AnimatedSection>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {localizedVideos.map((video, index) => (
                  <AnimatedSection key={video.id} delay={index * 0.05}>
                    <div className="gallery-reveal">
                      <AutoPlayVideoCard
                        video={video}
                        className="min-h-[260px]"
                        showMeta={false}
                        onClick={() => setSelectedVideo(video.src)}
                      />
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {filteredImages.map((image, index) => (
                <AnimatedSection key={image.id} delay={index * 0.03}>
                  <InteractiveCard
                    className={cn(
                      'gallery-reveal group h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/5',
                      editorialSizes[index % editorialSizes.length]
                    )}
                    glowColor="rgba(212, 175, 55, 0.16)"
                  >
                    <button
                      type="button"
                      onClick={() => openImageLightbox(filteredImages, index)}
                      className="relative h-full w-full text-right"
                    >
                      <div className="media-sheen absolute inset-0 z-10" />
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
                    </button>
                  </InteractiveCard>
                </AnimatedSection>
              ))}
            </div>
          )}

          {activeTab === 'videos' && (
            <>
              <AnimatedSection className="mb-8 text-center">
                <h3 className="text-2xl font-bold gold-text">{content.videosTitle}</h3>
                <p className="mt-2 text-white/60">{content.videosDescription}</p>
              </AnimatedSection>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {localizedVideos.map((video, index) => (
                  <AnimatedSection key={video.id} delay={index * 0.05}>
                    <div className="gallery-reveal">
                      <AutoPlayVideoCard
                        video={video}
                        className="min-h-[300px]"
                        showMeta={false}
                        onClick={() => setSelectedVideo(video.src)}
                      />
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <PageConversionSection
        content={content.conversion as typeof pageConversionThemes.gallery}
        className="border-y border-white/10 bg-[#0B0B0B]"
      />

      <section className="bg-[#090909] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-6 text-center">
            <p className="text-sm uppercase tracking-[0.34em] text-white/45">
              {content.continuousFlow}
            </p>
          </AnimatedSection>
          <div className="space-y-4">
            <MediaRibbon items={galleryImages.slice(0, 7)} />
            <MediaRibbon items={galleryImages.slice(6)} reverse />
          </div>
        </div>
      </section>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] sm:max-w-7xl overflow-hidden border-yellow-400/20 bg-black/60 shadow-2xl backdrop-blur-2xl p-0 h-[90vh] flex items-center justify-center">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 sm:right-6 top-4 sm:top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-white/70 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white"
          >
            <X size={24} />
          </button>

          {selectedImage !== null && lightboxImages[selectedImage] && (
            <div className="relative h-full w-full flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={lightboxImages[selectedImage].src}
                  alt={lightboxImages[selectedImage].title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-[85vh] w-full max-w-[90vw] object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.05)] cursor-grab active:cursor-grabbing"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.7}
                  onDragEnd={(_, { offset, velocity }) => {
                    const swipe = Math.abs(offset.x) * velocity.x;
                    if (swipe < -10000) {
                      nextImage();
                    } else if (swipe > 10000) {
                      previousImage();
                    }
                  }}
                />
              </AnimatePresence>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  previousImage();
                }}
                className="group absolute left-2 sm:left-6 top-1/2 flex h-12 w-12 sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/80 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-yellow-400/50 hover:bg-yellow-400/20 hover:text-white"
              >
                <ChevronLeft size={28} className="transition-transform group-hover:-translate-x-1" />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="group absolute right-2 sm:right-6 top-1/2 flex h-12 w-12 sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/80 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-yellow-400/50 hover:bg-yellow-400/20 hover:text-white"
              >
                <ChevronRight size={28} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-6xl border-yellow-400/20 bg-black/95 p-0">
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute right-4 top-4 z-50 text-white/65 transition-colors hover:text-white"
          >
            <X size={30} />
          </button>

          {selectedVideo && (
            <div className="relative">
              <video
                src={selectedVideo}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="max-h-[82vh] w-full"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-white/75 backdrop-blur-md">
                <Play size={16} className="fill-current" />
                {content.videoPlayback}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
