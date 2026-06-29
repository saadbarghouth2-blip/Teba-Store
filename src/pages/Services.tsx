import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Utensils,
  Palette,
  Music,
  Camera,
  Car,
  Shield,
  Wifi,
  Sparkles,
  Users,
  Lightbulb,
  Flower2,
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ImmersiveMediaShowcase from '../components/ImmersiveMediaShowcase';
import InteractiveCard from '../components/InteractiveCard';
import PageConversionSection from '../components/PageConversionSection';
import ParticleBackground from '../components/ParticleBackground';
import VideoBackground from '../components/VideoBackground';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { mediaImages, mediaVideos } from '../data/mediaLibrary';
import { pickLocalized } from '../lib/locale';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const { t, i18n } = useTranslation();
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesShowcaseHeroVideo = mediaVideos[19] ?? mediaVideos[3];
  const servicesShowcaseSideVideos = [
    mediaVideos[16],
    mediaVideos[17],
    mediaVideos[18],
  ].filter((video): video is (typeof mediaVideos)[number] => Boolean(video));
  const servicesShowcaseImages = [
    mediaImages.find((img) => img.id === 'womens-hall'),
    mediaImages.find((img) => img.id === 'mens-hall'),
    mediaImages.find((img) => img.id === 'palace-exterior'),
    ...mediaImages.filter((_, index) => index % 2 === 1).slice(0, 20),
  ].filter((img): img is NonNullable<typeof img> => Boolean(img));

  useEffect(() => {
    gsap.fromTo(
      '.service-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 80%',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const content = pickLocalized(i18n.language, {
    ar: {
      serviceFeatures: [
        ['تخطيط شامل', 'تنسيق مع الموردين', 'إدارة الوقت', 'متابعة يوم الحدث'],
        ['مأكولات متنوعة', 'حلويات فاخرة', 'مشروبات', 'بوفيه مفتوح'],
        ['تصميم داخلي', 'زهور ونباتات', 'إضاءة', 'ديكور مخصص'],
        ['دي جي', 'نظام صوتي', 'إضاءة مسرحية', 'فقرات ترفيهية'],
        ['تصوير فوتوغرافي', 'تصوير فيديو', 'مونتاج', 'ألبوم رقمي'],
        ['صف سيارات', 'استقبال الضيوف', 'تنظيم المرور', 'أمان السيارات'],
        ['حراسة أمنية', 'كاميرات مراقبة', 'نقاط تفتيش', 'طوارئ'],
        ['واي فاي مجاني', 'سرعة عالية', 'تغطية كاملة', 'دعم فني'],
      ],
      additionalTitle: 'خدمات إضافية',
      additionalSubtitle: 'نقدم لك المزيد من الخدمات لإنجاح مناسبتك',
      additionalServices: ['تنظيف ما بعد الحدث', 'استقبال الضيوف', 'استشارات إضاءة', 'تنسيق الزهور'],
      processTitle: 'كيف نعمل؟',
      processSubtitle: 'خطوات بسيطة لحجز مناسبتك',
      process: [
        { step: '01', title: 'الاستشارة', desc: 'تواصل معنا لمناقشة احتياجاتك' },
        { step: '02', title: 'الزيارة', desc: 'زيارة القصر ومعاينة المرافق' },
        { step: '03', title: 'التخطيط', desc: 'وضع خطة مفصلة للمناسبة' },
        { step: '04', title: 'التنفيذ', desc: 'إقامة مناسبتك بنجاح تام' },
      ],
      showcase: {
        eyebrow: 'جودة التفاصيل',
        title: 'الخدمات تتحدث عن فخامة المكان',
        description:
          'نعرض لك لمحة حية عن مستوى الضيافة، التنسيق، وتجهيزات القاعات التي نعدك بها لتكون مناسبتك استثنائية.',
        cta: 'شاهد المعرض الكامل',
      },
      ctaTitle: 'هل تحتاج إلى خدمة مخصصة؟',
      ctaDescription: 'نستطيع تخصيص خدماتنا لتناسب احتياجاتك الخاصة',
      ctaLabel: 'تواصل معنا',
      conversion: pageConversionThemes.services,
    },
    en: {
      serviceFeatures: [
        ['Full planning', 'Vendor coordination', 'Time management', 'Event-day follow-up'],
        ['Varied cuisine', 'Luxury desserts', 'Refreshing beverages', 'Open buffet'],
        ['Interior styling', 'Flowers and greenery', 'Lighting design', 'Custom decor'],
        ['DJ service', 'Sound system', 'Stage lighting', 'Entertainment segments'],
        ['Photography', 'Video coverage', 'Editing', 'Digital album'],
        ['Valet handling', 'Guest reception', 'Traffic flow', 'Vehicle care'],
        ['Security staff', 'Surveillance cameras', 'Checkpoints', 'Emergency readiness'],
        ['Free Wi-Fi', 'High speed', 'Full coverage', 'Technical support'],
      ],
      additionalTitle: 'Additional Services',
      additionalSubtitle: 'We provide extra touches that help complete your event professionally.',
      additionalServices: ['Post-event cleanup', 'Guest reception', 'Lighting consultation', 'Floral coordination'],
      processTitle: 'How We Work',
      processSubtitle: 'Simple steps to move from inquiry to event day.',
      process: [
        { step: '01', title: 'Consultation', desc: 'We discuss your needs, priorities, and event style.' },
        { step: '02', title: 'Venue review', desc: 'You explore the venue and evaluate the setup that fits best.' },
        { step: '03', title: 'Planning', desc: 'We build a detailed execution plan around the chosen services.' },
        { step: '04', title: 'Delivery', desc: 'Our team executes the event with organized on-site follow-through.' },
      ],
      showcase: {
        eyebrow: 'Service Excellence',
        title: 'A Glimpse of True Luxury',
        description:
          'Experience the quality of our hospitality, premium décor, and flawless event execution that makes every celebration extraordinary.',
        cta: 'View the full gallery',
      },
      ctaTitle: 'Need a custom service plan?',
      ctaDescription: 'We can tailor our services to match your event goals, guest flow, and preferred style.',
      ctaLabel: 'Contact Us',
      conversion: {
        tone: 'sky',
        eyebrow: 'Services That Support the Decision',
        title: 'Every service moves you closer to a complete event experience',
        description:
          'Clear, connected services make clients feel that everything they need is available in one place and under one coordinated team.',
        assuranceTitle: 'Why do clear services help conversion?',
        summary:
          'When services are well explained and integrated, booking becomes faster and more comfortable for the client.',
        stepsTitle: 'How do we turn service into a full experience?',
        ctaTitle: 'Discuss your required services with a team that connects the details',
        ctaDescription:
          'We can build a tailored service plan whether you need full coordination or selected upgrades that elevate the event.',
        highlights: [
          { title: 'Connected service flow', description: 'Planning, hospitality, decor, and execution work together under one clear vision.' },
          { title: 'Customization that fits', description: 'Services can be shaped around your actual needs rather than unnecessary extras.' },
          { title: 'Less pressure on you', description: 'A single coordinated team means fewer follow-ups and smoother preparation.' },
        ],
        assurances: [
          'A clear distinction between essential services and optional upgrades.',
          'The ability to build a tailored experience around your event style.',
          'Operational follow-up to keep all moving parts coordinated.',
        ],
        steps: [
          { label: '01', title: 'Set the priorities', description: 'We identify the services that matter most for your event type and scale.' },
          { label: '02', title: 'Build the right mix', description: 'We align hospitality, setup, decor, and support services into one offer.' },
          { label: '03', title: 'Deliver a polished result', description: 'On event day, the team keeps all elements working in sync from start to finish.' },
        ],
        primaryAction: { label: 'Request a Custom Service', href: '/contact' },
        secondaryAction: { label: 'Start Booking', href: '/booking' },
      },
    },
  });

  const mainServices = [
    { icon: Calendar, title: 'services.planning.title', desc: 'services.planning.desc', imageId: 'epal7152' },
    { icon: Utensils, title: 'services.catering.title', desc: 'services.catering.desc', imageId: 'ipmf9395' },
    { icon: Palette, title: 'services.decor.title', desc: 'services.decor.desc', imageId: 'gaia3508' },
    { icon: Music, title: 'services.entertainment.title', desc: 'services.entertainment.desc', imageId: 'folk2327' },
    { icon: Camera, title: 'services.photography.title', desc: 'services.photography.desc', imageId: 'cvib8430' },
    { icon: Car, title: 'services.valet.title', desc: 'services.valet.desc', imageId: 'palace-exterior' },
    { icon: Shield, title: 'services.security.title', desc: 'services.security.desc', imageId: 'gxxn6429' },
    { icon: Wifi, title: 'services.wifi.title', desc: 'services.wifi.desc', imageId: 'itxt9576' },
  ];

  const additionalIcons = [Sparkles, Users, Lightbulb, Flower2];

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground
          videoSrc="/images/KVYC4026.MP4"
          posterSrc={mediaVideos[3].posterSrc}
          overlayOpacity={0.3}
        />
        
        <div className="absolute inset-0 z-0">
          <ParticleBackground />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12 sm:mt-16">
          <AnimatedSection>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <Sparkles size={16} className="animate-pulse-gold" />
              <span>{t('services.page.subtitle')}</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold gold-text text-shimmer tracking-tight">
              {t('services.page.title')}
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section ref={servicesRef} className="bg-[#1A1A1A] py-8 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {mainServices.map(({ icon: Icon, title, desc, imageId }, index) => {
              const image = mediaImages.find((img) => img.id === imageId);
              return (
                <InteractiveCard
                  key={index}
                  className="service-card group relative h-[380px] overflow-hidden rounded-2xl border border-white/10 sm:h-[460px] sm:rounded-3xl lg:h-[400px]"
                  glowColor="rgba(212, 175, 55, 0.25)"
                >
                  <div className="absolute inset-0 z-10 media-sheen" />
                  {image && (
                    <>
                      <img
                        src={image.src}
                        alt={t(title)}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className={cn('absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity duration-500 group-hover:opacity-80', image.accent)} />
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent sm:via-[#0B0B0B]/70" />
                  <div className="absolute inset-0 bg-[#0B0B0B]/20 transition-opacity duration-500 group-hover:opacity-0" />
                  
                  <div className="relative z-20 flex h-full flex-col justify-end p-5 sm:p-6 sm:px-8">
                    <div className="mb-auto mt-2 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-yellow-300 backdrop-blur-md transition-all group-hover:-translate-y-2 group-hover:border-yellow-400/50 group-hover:bg-yellow-400/20 sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Icon size={24} />
                    </div>
                    
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-3">
                      <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">{t(title)}</h3>
                      <p className="mb-4 text-sm leading-6 text-white/75 sm:text-base sm:leading-7">{t(desc)}</p>
                      
                      <ul className="space-y-2 pt-2 border-t border-white/10 mt-4 h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:h-[120px] group-hover:opacity-100">
                        {content.serviceFeatures[index].map((feature) => (
                          <li key={feature} className="flex items-center gap-2.5 text-xs text-white/90 sm:text-sm">
                            <span className="h-1 w-1 shrink-0 rounded-full bg-yellow-400" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-8 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text mb-4">{content.additionalTitle}</h2>
            <p className="text-white/60">{content.additionalSubtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {content.additionalServices.map((title, index) => {
              const Icon = additionalIcons[index];
              return (
                <div
                  key={title}
                  className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center hover:border-yellow-400/50 transition-all"
                >
                  <Icon className="text-yellow-400 mx-auto mb-4" size={32} />
                  <h3 className="text-white font-medium">{title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-8 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text mb-4">{content.processTitle}</h2>
            <p className="text-white/60">{content.processSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {content.process.map((item, index) => (
              <div key={item.step} className="relative text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center mx-auto mb-3 sm:w-20 sm:h-20 sm:mb-4">
                  <span className="text-lg font-bold text-[#1A1A1A] sm:text-2xl">{item.step}</span>
                </div>
                <h3 className="text-base font-semibold text-white mb-1 sm:text-xl sm:mb-2">{item.title}</h3>
                <p className="text-white/60 text-xs sm:text-sm">{item.desc}</p>
                {index < content.process.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-yellow-500/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImmersiveMediaShowcase
        className="bg-[#0D0D0D]"
        eyebrow={content.showcase.eyebrow}
        title={content.showcase.title}
        description={content.showcase.description}
        heroVideo={servicesShowcaseHeroVideo}
        sideVideos={servicesShowcaseSideVideos}
        images={servicesShowcaseImages}
        cta={{
          label: content.showcase.cta,
          to: '/gallery',
        }}
      />

      <PageConversionSection content={content.conversion as typeof pageConversionThemes.services} className="bg-[#111111]" />

      <section className="bg-gradient-to-r from-yellow-500/10 via-yellow-600/10 to-yellow-500/10 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.ctaTitle}</h2>
          <p className="text-white/60 mb-8">{content.ctaDescription}</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-full font-semibold text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all"
          >
            {content.ctaLabel}
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
