import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Users,
  TrendingUp,
  Coffee,
  GlassWater,
  CupSoda,
  Flame,
  Droplets,
  Check,
  Star,
  ArrowLeft,
  Crown,
  Gem,
  Camera,
  Sofa,
  MapPin,
  Shield,
  Sparkles,
  TrendingUp as TrendIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import AnimatedSection from '../components/AnimatedSection';
import PageConversionSection from '../components/PageConversionSection';
import { mediaVideos } from '../data/mediaLibrary';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';

gsap.registerPlugin(ScrollTrigger);

const MenSection = () => {
  const { i18n } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'services' | 'features' | 'gallery'>('services');
  const menHeroVideo = { src: '/images/PJUK1429.MP4', posterSrc: '' };
  const menFeatureVideo = mediaVideos[14] ?? mediaVideos[10] ?? mediaVideos[2];

  const content = pickLocalized(i18n.language, {
    ar: {
      heroBadge: 'قسم الرجال',
      heroTitle: 'قسم الرجال',
      heroDescription:
        'مساحة رجالية فاخرة تمنح استقبال الضيوف حضوراً أقوى بفضل الرحابة، الجلسات العربية، والخدمة المنظمة المناسبة للمناسبات الخاصة.',
      bookLabel: 'احجز الآن',
      galleryLabel: 'شاهد المعرض',
      stats: [
        { number: '400', label: 'سعة الضيوف (داخلي)' },
        { number: '400', label: 'متر مربع' },
        { number: '6', label: 'خدمات متنوعة' },
        { number: '24/7', label: 'خدمة العملاء' },
      ],
      overviewBadge: 'نظرة عامة',
      overviewTitle: 'قاعة رجالية فاخرة',
      overviewDescription:
        'قسم الرجال يتميز برحابة واضحة وقاعة داخلية فاخرة تتسع لـ 400 ضيف، بالإضافة إلى ساحة خارجية تمنح استقبال الضيوف هيبة وفخامة.',
      overviewFeatures: [
        { title: 'سعة 400 ضيف', desc: 'قاعة داخلية فسيحة' },
        { title: 'ارتفاع مميز', desc: 'يعزز حضور المكان بصرياً' },
        { title: 'جلسات عربية', desc: 'طابع ضيافة سعودي راقٍ' },
        { title: 'ساحة خارجية', desc: 'مساحة إضافية للاستقبال' },
      ],
      elevationBadge: 'ارتفاع مميز',
      tabs: {
        services: 'الخدمات',
        features: 'المميزات',
        gallery: 'المعرض',
      },
      servicesTitle: 'خدمات الضيافة',
      servicesDescription: 'خدمات أساسية تدعم استقبال الضيوف وتُظهر قيمة المناسبة منذ اللحظة الأولى.',
      services: [
        { icon: Coffee, title: 'قهوة عربية أصيلة', desc: 'تقديم تقليدي يليق بالمجلس والاستقبال.' },
        { icon: GlassWater, title: 'عصائر طازجة متنوعة', desc: 'خيارات ضيافة منعشة طوال المناسبة.' },
        { icon: CupSoda, title: 'شاي بأنواعه', desc: 'تقديم كلاسيكي يضيف إلى تجربة الضيافة.' },
        { icon: Flame, title: 'مباخر وعود وفحم', desc: 'تفاصيل تعكس طابع الضيافة السعودية.' },
        { icon: Droplets, title: 'مستلزمات راقية', desc: 'عناية مستمرة بالتفاصيل الخدمية.' },
        { icon: Users, title: 'فريق مباشرين محترفين', desc: 'خدمة منظمة لضمان راحة الضيوف.' },
      ],
      featuresTitle: 'مميزات القسم',
      featuresDescription: 'عناصر تجعل قسم الرجال أكثر ملاءمة للاستقبال الراقي والمناسبات ذات الحضور الرسمي.',
      features: [
        { icon: TrendIcon, title: 'ارتفاع مميز', desc: 'يعطي المكان فخامة ورونقاً خاصاً.' },
        { icon: Sofa, title: 'جلسات عربية فاخرة', desc: 'جلسات أنيقة ومريحة بطابع سعودي راقٍ.' },
        { icon: MapPin, title: 'مدخل واسع', desc: 'وصول أسهل وتنظيم أفضل لحركة الضيوف.' },
        { icon: Shield, title: 'خصوصية أكبر', desc: 'المساحة وطبيعة التوزيع تمنح شعوراً أكثر راحة.' },
      ],
      galleryTitle: 'معرض الصور',
      galleryDescription: 'جولة داخل القسم الرجالي ومشاهد الضيافة والاستقبال.',
      galleryImages: [
        { src: '/images/gallery-2.jpg', title: 'المجلس الرئيسي' },
        { src: '/images/mens-hall.jpg', title: 'الجلسات العربية' },
        { src: '/images/gallery-3.jpg', title: 'منطقة الضيافة' },
        { src: '/images/gallery-5.jpg', title: 'الديكور الفاخر' },
        { src: '/images/gallery-1.jpg', title: 'تفاصيل المكان' },
        { src: '/images/gallery-4.jpg', title: 'خدمة القهوة' },
      ],
      elevationTitle: 'ارتفاع يضيف هيبة إلى الاستقبال',
      elevationDescription:
        'طبيعة المساحة والارتفاع تمنح قسم الرجال حضوراً بصرياً أقوى، مع شعور أفضل بالرحابة والخصوصية أثناء استقبال الضيوف.',
      elevationPoints: [
        'إطلالة أوضح على المشهد العام داخل القسم.',
        'تهوية طبيعية أفضل أثناء الاستقبال.',
        'إضاءة مريحة تعزز الشعور بالرحابة.',
        'خصوصية أكبر وحركة أكثر سلاسة للضيوف.',
      ],
      videoTitle: 'شاهد أجواء قسم الرجال',
      videoDescription:
        'لقطات متحركة توضح كيف يظهر المجلس وتجربة الضيافة عند استقبال الضيوف داخل المساحة الرجالية.',
      testimonialsTitle: 'آراء الضيوف',
      testimonials: [
        {
          name: 'محمد العلي',
          role: 'ضيف سعيد',
          text: 'قسم الرجال مميز جداً. الجلسات مريحة والاستقبال منظم، والمكان يعطي حضوراً فاخراً بالفعل.',
          rating: 5,
        },
        {
          name: 'أحمد الخالد',
          role: 'ضيف سعيد',
          text: 'مكان مناسب جداً لاستقبال الضيوف، والقهوة العربية والخدمة كلها كانت على مستوى راقٍ.',
          rating: 5,
        },
      ],
      ctaTitle: 'جاهز لحجز مناسبتك؟',
      ctaDescription:
        'دعنا نساعدك في ترتيب استقبال ضيوفك داخل مساحة تمنح المناسبة حضوراً أوضح وتجربة أرقى.',
      ctaButton: 'احجز الآن',
      modalAlt: 'صورة من قسم الرجال',
      conversion: pageConversionThemes.men,
    },
    en: {
      heroBadge: "Men's Section",
      heroTitle: "Men's Section",
      heroDescription:
        "A refined men's space designed to give guest reception a stronger presence through spacious hosting, Arabic seating, and more organized service.",
      bookLabel: 'Book Now',
      galleryLabel: 'View Gallery',
      stats: [
        { number: '400', label: 'Guest Capacity (Indoor)' },
        { number: '400', label: 'Square Meters' },
        { number: '6', label: 'Core Services' },
        { number: '24/7', label: 'Client Support' },
      ],
      overviewBadge: 'Overview',
      overviewTitle: "A premium men's indoor hall",
      overviewDescription:
        "The men's section features a spacious indoor hall for up to 400 guests, complemented by a large outdoor courtyard for a complete hosting experience.",
      overviewFeatures: [
        { title: '400-guest capacity', desc: 'Spacious indoor hall layout.' },
        { title: 'Distinctive elevation', desc: 'Strengthens the visual presence of the venue.' },
        { title: 'Arabic seating', desc: 'A polished Saudi hospitality tone.' },
        { title: 'Outdoor Courtyard', desc: 'Additional reception space.' },
      ],
      elevationBadge: 'Distinctive Elevation',
      tabs: {
        services: 'Services',
        features: 'Features',
        gallery: 'Gallery',
      },
      servicesTitle: 'Hospitality services',
      servicesDescription: 'Core services that support guest reception and strengthen the quality of the occasion from the first moment.',
      services: [
        { icon: Coffee, title: 'Authentic Arabic coffee', desc: 'A traditional presentation that suits reception and hosting.' },
        { icon: GlassWater, title: 'Fresh juice variety', desc: 'Refreshing hospitality options throughout the event.' },
        { icon: CupSoda, title: 'Tea service', desc: 'A classic addition to the reception experience.' },
        { icon: Flame, title: 'Incense and oud setup', desc: 'Touches that reflect Saudi hospitality traditions.' },
        { icon: Droplets, title: 'Premium guest amenities', desc: 'Consistent care for smaller service details.' },
        { icon: Users, title: 'Professional service staff', desc: 'Organized support that keeps guest reception smooth.' },
      ],
      featuresTitle: 'Section features',
      featuresDescription: "Elements that make the men's section especially suitable for elegant hosting and formal gatherings.",
      features: [
        { icon: TrendIcon, title: 'Distinctive elevation', desc: 'Adds a stronger visual presence and sense of prestige.' },
        { icon: Sofa, title: 'Luxury Arabic seating', desc: 'Comfortable and elegant seating with a polished hospitality tone.' },
        { icon: MapPin, title: 'Wide entrance', desc: 'Improves guest flow and makes arrival easier to manage.' },
        { icon: Shield, title: 'Greater privacy', desc: 'The layout creates a calmer and more controlled reception environment.' },
      ],
      galleryTitle: 'Photo gallery',
      galleryDescription: "A visual tour through the men's section, hospitality setup, and reception atmosphere.",
      galleryImages: [
        { src: '/images/gallery-2.jpg', title: 'Main majlis' },
        { src: '/images/mens-hall.jpg', title: 'Arabic seating' },
        { src: '/images/gallery-3.jpg', title: 'Hospitality area' },
        { src: '/images/gallery-5.jpg', title: 'Luxury decor' },
        { src: '/images/gallery-1.jpg', title: 'Venue details' },
        { src: '/images/gallery-4.jpg', title: 'Coffee service' },
      ],
      elevationTitle: 'An elevated setting that strengthens the reception mood',
      elevationDescription:
        "The spatial height and layout give the men's section a stronger presence, better openness, and a more comfortable hosting atmosphere for guests.",
      elevationPoints: [
        'A clearer visual read of the reception scene.',
        'Better natural ventilation during hosting.',
        'Comfortable lighting that enhances spaciousness.',
        'More privacy and smoother guest movement.',
      ],
      videoTitle: "See the men's section in motion",
      videoDescription:
        "Moving visuals show how the majlis, hospitality, and arrival experience come together inside the men's section.",
      testimonialsTitle: 'Guest feedback',
      testimonials: [
        {
          name: 'Mohammed Al-Ali',
          role: 'Happy guest',
          text: "The men's section felt impressive and well organized. The seating was comfortable and the overall reception looked premium.",
          rating: 5,
        },
        {
          name: 'Ahmed Al-Khalid',
          role: 'Happy guest',
          text: 'A very suitable place for receiving guests. The Arabic coffee, service, and overall atmosphere all felt polished.',
          rating: 5,
        },
      ],
      ctaTitle: 'Ready to reserve your occasion?',
      ctaDescription:
        'Let us help you host your guests in a space that gives the event stronger presence and a more polished reception experience.',
      ctaButton: 'Reserve Now',
      modalAlt: "Men's section preview",
      conversion: {
        tone: 'amber',
        eyebrow: 'Hosting Presence That Supports the Decision',
        title: "The men's section is designed for clients who want a stronger reception atmosphere",
        description:
          "Clients interested in the men's section usually care about hospitality tone, reception scale, seating comfort, and the visual presence of the majlis.",
        assuranceTitle: 'What makes the decision easier for the host and family?',
        summary:
          "From entrance flow to seating, hospitality, and overall layout, the men's section is shaped to create a welcoming and high-presence reception experience.",
        stepsTitle: "How do we prepare the men's reception professionally?",
        ctaTitle: 'Reserve a space that gives your guest reception stronger presence from the start',
        ctaDescription:
          'If you are comparing options for your event, our team can help you understand what best fits your guest count, hospitality priorities, and reception style.',
        highlights: [
          { title: 'A stronger hosting tone', description: 'The layout and visual atmosphere help the reception feel more polished and substantial.' },
          { title: 'Service that supports the scene', description: 'Hospitality, guest flow, and seating work together as one organized experience.' },
          { title: 'Clearer planning for the host', description: 'The section makes it easier to picture guest movement and the reception journey before booking.' },
        ],
        assurances: [
          'A clear explanation of the section setup and hospitality flow before commitment.',
          'Support in aligning guest count, layout comfort, and event tone.',
          'An experience built to feel organized, respectful, and visually strong for the host and guests.',
        ],
        steps: [
          { label: '01', title: 'Understand the reception style', description: 'We begin with guest count, event type, and the reception impression you want to create.' },
          { label: '02', title: 'Align the layout and service', description: 'We connect seating, hospitality, and guest flow into one suitable setup.' },
          { label: '03', title: 'Move into booking and preparation', description: 'Once the scene feels right, we proceed with confirmation and event readiness.' },
        ],
        primaryAction: { label: 'Complete Booking', href: '/booking' },
        secondaryAction: { label: 'Call Us Now', href: 'tel:0553335623' },
      },
    },
  });

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground videoSrc={menHeroVideo.src} posterSrc={menHeroVideo.posterSrc} overlayOpacity={0.3} />

        <div className="relative z-10 px-4 pt-6 text-center sm:pt-20">
          <AnimatedSection>
            <div className="mb-4 flex items-center justify-center gap-2">
              <Crown className="text-yellow-400" size={20} />
              <span className="rounded-full bg-yellow-400/10 px-4 py-2 text-sm font-medium uppercase tracking-widest text-yellow-400">
                {content.heroBadge}
              </span>
            </div>

            <h1 className="mb-4 text-4xl font-bold gold-text sm:text-5xl md:text-6xl lg:text-7xl">
              {content.heroTitle}
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80 sm:text-xl">
              {content.heroDescription}
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/booking"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-8 py-4 font-semibold text-[#1A1A1A] transition-all hover:from-yellow-400 hover:to-yellow-500"
              >
                <Coffee size={20} />
                {content.bookLabel}
              </Link>
              <button
                onClick={() => setActiveTab('gallery')}
                className="flex items-center gap-2 rounded-full border-2 border-yellow-400 px-8 py-4 font-semibold text-yellow-400 transition-all hover:bg-yellow-400 hover:text-[#1A1A1A]"
              >
                <Camera size={20} />
                {content.galleryLabel}
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0D0D0D] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {content.stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1}>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold gold-text sm:text-3xl">{stat.number}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <AnimatedSection animation="slideRight" className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src="/images/mens-hall.jpg"
                    alt={content.heroTitle}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 -z-10 h-32 w-32 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-amber-500/30" />
                <div className="absolute -left-6 -top-6 -z-10 h-24 w-24 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-amber-500/30" />
                <div className="absolute -bottom-4 left-8 flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 px-6 py-3 font-bold text-[#1A1A1A]">
                  <TrendingUp size={20} />
                  {content.elevationBadge}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideLeft" delay={0.2} className="order-1 lg:order-2">
              <div className="mb-4 flex items-center gap-2">
                <Gem className="text-yellow-400" size={24} />
                <span className="text-sm font-medium uppercase tracking-wider text-yellow-400">
                  {content.overviewBadge}
                </span>
              </div>

              <h2 className="mb-6 text-3xl font-bold gold-text sm:text-4xl">
                {content.overviewTitle}
              </h2>

              <p className="mb-6 text-lg leading-relaxed text-white/80">
                {content.overviewDescription}
              </p>

              <div className="mb-8 grid grid-cols-2 gap-4">
                {content.overviewFeatures.map((feature) => (
                  <div key={feature.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h4 className="mb-1 font-semibold text-yellow-400">{feature.title}</h4>
                    <p className="text-sm text-white/60">{feature.desc}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 font-semibold text-[#1A1A1A] transition-all hover:from-yellow-400 hover:to-yellow-500"
              >
                {content.bookLabel}
                <ArrowLeft size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <AnimatedSection animation="slideRight">
              <div className="mb-6 flex items-center gap-3">
                <TrendingUp className="text-yellow-400" size={40} />
                <h2 className="text-3xl font-bold gold-text sm:text-4xl">
                  {content.elevationTitle}
                </h2>
              </div>
              <p className="mb-6 text-lg leading-relaxed text-white/80">
                {content.elevationDescription}
              </p>
              <ul className="space-y-3">
                {content.elevationPoints.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/70">
                    <Check className="text-yellow-400" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection animation="slideLeft" delay={0.2}>
              <div className="flex aspect-video items-center justify-center rounded-2xl border border-yellow-400/20 bg-gradient-to-br from-yellow-500/10 to-amber-500/10">
                <TrendingUp className="text-yellow-400/30" size={120} />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap justify-center gap-2 sm:mb-8">
            {[
              { id: 'services', label: content.tabs.services, icon: Coffee },
              { id: 'features', label: content.tabs.features, icon: Sparkles },
              { id: 'gallery', label: content.tabs.gallery, icon: Camera },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'services' | 'features' | 'gallery')}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all sm:px-6 sm:py-3 sm:text-base ${
                  activeTab === tab.id
                    ? 'bg-yellow-500 text-[#1A1A1A]'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="min-h-[320px] sm:min-h-[400px]">
            {activeTab === 'services' && (
              <AnimatedSection>
                <div className="mb-8 text-center">
                  <h3 className="mb-2 text-2xl font-bold gold-text">{content.servicesTitle}</h3>
                  <p className="text-white/60">{content.servicesDescription}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {content.services.map(({ icon: Icon, title, desc }, index) => (
                    <div
                      key={`${title}-${index}`}
                      className="group flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-yellow-400/50"
                    >
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 transition-transform group-hover:scale-110">
                        <Icon className="text-yellow-400" size={24} />
                      </div>
                      <div>
                        <h4 className="mb-1 font-medium text-white">{title}</h4>
                        <p className="text-sm text-white/60">{desc}</p>
                      </div>
                      <Check className="mr-auto flex-shrink-0 text-green-400" size={20} />
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            )}

            {activeTab === 'features' && (
              <AnimatedSection>
                <div className="mb-8 text-center">
                  <h3 className="mb-2 text-2xl font-bold gold-text">{content.featuresTitle}</h3>
                  <p className="text-white/60">{content.featuresDescription}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {content.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="group rounded-xl border border-white/10 bg-white/5 p-6 text-center transition-all hover:border-yellow-400/50"
                    >
                      <feature.icon className="mx-auto mb-4 text-yellow-400 transition-transform group-hover:scale-110" size={40} />
                      <h4 className="mb-2 font-medium text-white">{feature.title}</h4>
                      <p className="text-sm text-white/60">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            )}

            {activeTab === 'gallery' && (
              <AnimatedSection>
                <div className="mb-8 text-center">
                  <h3 className="mb-2 text-2xl font-bold gold-text">{content.galleryTitle}</h3>
                  <p className="text-white/60">{content.galleryDescription}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {content.galleryImages.map((image) => (
                    <button
                      key={image.src}
                      type="button"
                      className="group relative aspect-square overflow-hidden rounded-xl"
                      onClick={() => setSelectedImage(image)}
                    >
                      <img
                        src={image.src}
                        alt={image.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <div className="absolute bottom-4 right-4 font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {image.title}
                      </div>
                    </button>
                  ))}
                </div>
              </AnimatedSection>
            )}
          </div>
        </div>
      </section>

      <section className="relative bg-[#0D0D0D] py-14 sm:py-20">
        <VideoBackground videoSrc={menFeatureVideo.src} posterSrc={menFeatureVideo.posterSrc} overlayOpacity={0.7} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <Sparkles className="mx-auto mb-4 text-yellow-400" size={40} />
            <h2 className="mb-4 text-3xl font-bold gold-text sm:text-4xl">
              {content.videoTitle}
            </h2>
            <p className="mx-auto max-w-2xl text-white/70">
              {content.videoDescription}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="aspect-video overflow-hidden rounded-2xl">
              <video autoPlay muted loop playsInline className="h-full w-full object-cover">
                <source src={menFeatureVideo.src} type="video/mp4" />
              </video>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <Star className="mx-auto mb-4 text-yellow-400" size={40} />
            <h2 className="text-3xl font-bold gold-text sm:text-4xl">
              {content.testimonialsTitle}
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-6">
            {content.testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                  <div className="mb-4 flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="fill-yellow-400 text-yellow-400" size={18} />
                    ))}
                  </div>
                  <p className="mb-6 leading-relaxed text-white/80">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 font-bold text-[#1A1A1A]">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-white/60">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <PageConversionSection
        content={content.conversion as typeof pageConversionThemes.men}
        className="bg-[#0D0D0D]"
      />

      <section className="bg-gradient-to-r from-yellow-500/10 via-amber-500/10 to-yellow-500/10 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <Crown className="mx-auto mb-6 text-yellow-400" size={48} />
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              {content.ctaTitle}
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-white/60">
              {content.ctaDescription}
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-8 py-4 font-semibold text-[#1A1A1A] transition-all hover:from-yellow-400 hover:to-yellow-500"
            >
              <Coffee size={20} />
              {content.ctaButton}
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage.src}
            alt={selectedImage.title || content.modalAlt}
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default MenSection;
