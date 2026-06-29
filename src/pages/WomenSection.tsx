import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Users,
  Sparkles,
  Music,
  Coffee,
  GlassWater,
  Cookie,
  Candy,
  Droplets,
  Check,
  Cake,
  Lightbulb,
  Star,
  ArrowLeft,
  Heart,
  Gem,
  Crown,
  Palette,
  Camera,
  Flower2,
  Sparkle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import AnimatedSection from '../components/AnimatedSection';
import PageConversionSection from '../components/PageConversionSection';
import { mediaVideos } from '../data/mediaLibrary';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';

const WomenSection = () => {
  const { i18n } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'services' | 'decor' | 'gallery'>('services');
  const womenHeroVideo = { src: '/images/QXLL0217.MP4', posterSrc: '' };
  const womenFeatureVideo = mediaVideos[13] ?? mediaVideos[9] ?? mediaVideos[1];

  const content = pickLocalized(i18n.language, {
    ar: {
      heroBadge: 'قسم السيدات',
      heroTitle: 'قسم السيدات',
      heroDescription:
        'قاعة نسائية فاخرة صُممت لتمنح العروس وضيوفها تجربة أكثر نعومة وأناقة مع تفاصيل راقية وخدمات داعمة لليلة مميزة.',
      bookLabel: 'احجز الآن',
      galleryLabel: 'شاهد المعرض',
      stats: [
        { number: '350-400', label: 'سعة الضيوف' },
        { number: '500', label: 'متر مربع' },
        { number: '10', label: 'خدمات متنوعة' },
        { number: '24/7', label: 'خدمة العملاء' },
      ],
      overviewBadge: 'نظرة عامة',
      overviewTitle: 'قاعة نسائية فاخرة',
      overviewDescription:
        'قسم السيدات في قصر طيبة مصمم خصيصاً لتوفير راحة أكبر للعروس والمدعوات داخل مساحة أنيقة، واسعة، ومدعومة بخدمات تضيف إلى التجربة لا تشتتها.',
      overviewFeatures: [
        { title: 'سعة 350-400 سيدة', desc: 'قاعة واسعة ومريحة' },
        { title: 'ديكور فاخر', desc: 'تصميم أنثوي أنيق' },
        { title: 'إضاءة احترافية', desc: 'ليزر وبخار وكشافات' },
        { title: 'مسرح مخصص', desc: 'للعروس والعروض' },
      ],
      luxuryBadge: 'قاعة فاخرة',
      tabs: {
        services: 'الخدمات',
        decor: 'الديكور',
        gallery: 'المعرض',
      },
      servicesTitle: 'الخدمات المتوفرة',
      servicesDescription: 'جميع الخدمات الأساسية التي تساعد على خروج المناسبة بصورة متكاملة.',
      services: [
        { icon: Users, title: 'عشاء كامل لـ 400 سيدة', desc: 'بوفيه مفتوح مع أصناف مختارة بعناية.' },
        { icon: Cake, title: 'كيكة زفاف ثلاثية الأبعاد', desc: 'تصميم مخصص يتوافق مع هوية المناسبة.' },
        { icon: Lightbulb, title: 'إضاءة احترافية', desc: 'مؤثرات بصرية تدعم أجواء الحفل.' },
        { icon: Music, title: 'دي جي مع أحدث الأغاني', desc: 'مكتبة موسيقية تناسب لحظات الدخول والاحتفال.' },
        { icon: Users, title: 'فريق مباشرات مع مشرفة', desc: 'خدمة منظمة تراعي راحة المدعوات.' },
        { icon: Coffee, title: 'قهوة عربية فاخرة', desc: 'تقديم يليق بمشهد الاستقبال والزفة.' },
        { icon: GlassWater, title: 'عصائر طازجة متنوعة', desc: 'خيارات منعشة للضيافة طوال المناسبة.' },
        { icon: Cookie, title: 'معجنات وحلويات راقية', desc: 'تشكيلة ضيافة متوازنة ومناسبة للأجواء النسائية.' },
        { icon: Candy, title: 'تقديم أنيق للحلويات', desc: 'تفاصيل تضيف قيمة بصرية للبوفيه.' },
        { icon: Droplets, title: 'مستلزمات راقية', desc: 'عناية مستمرة بجودة التفاصيل الخدمية.' },
      ],
      decorTitle: 'خيارات الديكور',
      decorDescription: 'اختيارات متنوعة تساعدك على مواءمة شكل القاعة مع أسلوب المناسبة.',
      decorOptions: [
        { title: 'ديكور كلاسيكي', desc: 'أناقة ناعمة بطابع تقليدي راقٍ.' },
        { title: 'ديكور عصري', desc: 'خطوط حديثة ولمسات أكثر بساطة.' },
        { title: 'ديكور ملكي', desc: 'تفاصيل أغنى لحضور أكثر فخامة.' },
        { title: 'ديكور مخصص', desc: 'مرونة أكبر حسب ذوق العروس.' },
      ],
      galleryTitle: 'معرض الصور',
      galleryDescription: 'جولة بصرية داخل القاعة وأهم زواياها وتفاصيلها.',
      galleryImages: [
        { src: '/images/gallery-1.jpg', title: 'قاعة السيدات' },
        { src: '/images/gallery-4.jpg', title: 'منطقة الضيافة' },
        { src: '/images/gallery-5.jpg', title: 'المسرح والديكور' },
        { src: '/images/womens-hall.jpg', title: 'الإضاءة والتأثيرات' },
        { src: '/images/gallery-6.jpg', title: 'تفاصيل التقديم' },
        { src: '/images/gallery-3.jpg', title: 'مشهد القاعة' },
      ],
      videoTitle: 'شاهدي أجواء قسم السيدات',
      videoDescription:
        'استمتعي بجولة داخل القاعة وشاهدي كيف تتحول المساحة إلى تجربة أكثر دفئاً وأناقة في الليلة الخاصة.',
      testimonialsTitle: 'آراء العرائس',
      testimonials: [
        {
          name: 'سارة الأحمد',
          role: 'عروس سعيدة',
          text: 'قسم السيدات كان رائعاً. الديكور أنيق والخدمة منظمة جداً، وشعرت أن كل شيء يسير بهدوء واحترافية.',
          rating: 5,
        },
        {
          name: 'نورة السعد',
          role: 'عروس سعيدة',
          text: 'تجربة جميلة من البداية للنهاية. الإضاءة والديكور والضيافة كلها كانت على مستوى يليق بالمناسبة.',
          rating: 5,
        },
      ],
      ctaTitle: 'جاهزة لحجز مناسبتك؟',
      ctaDescription:
        'دعينا نساعدك في تخطيط يومك الخاص بخطوات أوضح وتجربة أكثر راحة من أول تواصل.',
      ctaButton: 'احجزي الآن',
      modalAlt: 'صورة من قسم السيدات',
      conversion: pageConversionThemes.women,
    },
    en: {
      heroBadge: "Women's Section",
      heroTitle: "Women's Section",
      heroDescription:
        "A refined women's hall designed to give the bride and her guests a softer, more elegant celebration experience with polished details and supportive service.",
      bookLabel: 'Book Now',
      galleryLabel: 'View Gallery',
      stats: [
        { number: '350-400', label: 'Guest Capacity' },
        { number: '500', label: 'Square Meters' },
        { number: '10', label: 'Core Services' },
        { number: '24/7', label: 'Client Support' },
      ],
      overviewBadge: 'Overview',
      overviewTitle: 'A luxury hall for elegant celebrations',
      overviewDescription:
        "The women's section at Qasr Tayiba is shaped to create a calmer, more graceful atmosphere with a spacious layout, refined decor, and services that support the event instead of complicating it.",
      overviewFeatures: [
        { title: '350-400 guest capacity', desc: 'A spacious and comfortable hall.' },
        { title: 'Luxury decor', desc: 'A soft and elegant visual direction.' },
        { title: 'Professional lighting', desc: 'Laser, haze, and highlight effects.' },
        { title: 'Dedicated stage', desc: 'Prepared for the bride and live moments.' },
      ],
      luxuryBadge: 'Luxury Hall',
      tabs: {
        services: 'Services',
        decor: 'Decor',
        gallery: 'Gallery',
      },
      servicesTitle: 'Included services',
      servicesDescription: 'Core services that help the celebration feel complete and professionally supported.',
      services: [
        { icon: Users, title: 'Dinner service for up to 400 guests', desc: 'An open buffet with curated hospitality options.' },
        { icon: Cake, title: 'Custom wedding cake', desc: 'A tailored design aligned with the event identity.' },
        { icon: Lightbulb, title: 'Professional lighting setup', desc: 'Visual effects that strengthen the event mood.' },
        { icon: Music, title: 'DJ experience', desc: 'Music flow that supports entrances and celebration moments.' },
        { icon: Users, title: 'Hostess team with supervision', desc: 'A service team focused on guest comfort and organization.' },
        { icon: Coffee, title: 'Premium Arabic coffee', desc: 'A presentation style that suits reception and entrance moments.' },
        { icon: GlassWater, title: 'Fresh juice variety', desc: 'Refreshing options for continuous hospitality.' },
        { icon: Cookie, title: 'Pastries and dessert service', desc: "A balanced hospitality spread for the women's hall atmosphere." },
        { icon: Candy, title: 'Elegant dessert presentation', desc: 'Details that add visual value to the buffet.' },
        { icon: Droplets, title: 'Premium guest amenities', desc: 'Consistent attention to smaller comfort details.' },
      ],
      decorTitle: 'Decor options',
      decorDescription: 'Different directions help align the hall atmosphere with the tone of the celebration.',
      decorOptions: [
        { title: 'Classic decor', desc: 'Soft elegance with a more traditional luxury feel.' },
        { title: 'Modern decor', desc: 'Cleaner styling with a lighter visual touch.' },
        { title: 'Royal decor', desc: 'Richer details for a stronger luxury presence.' },
        { title: 'Custom decor', desc: "More flexibility around the bride's preferred style." },
      ],
      galleryTitle: 'Photo gallery',
      galleryDescription: 'A visual tour of the hall, hospitality setup, and decorative atmosphere.',
      galleryImages: [
        { src: '/images/gallery-1.jpg', title: "Women's hall" },
        { src: '/images/gallery-4.jpg', title: 'Hospitality area' },
        { src: '/images/gallery-5.jpg', title: 'Stage and decor' },
        { src: '/images/womens-hall.jpg', title: 'Lighting atmosphere' },
        { src: '/images/gallery-6.jpg', title: 'Serving details' },
        { src: '/images/gallery-3.jpg', title: 'Hall visual scene' },
      ],
      videoTitle: "See the women's section in motion",
      videoDescription:
        'Take a visual tour inside the hall and see how the space turns into a softer, more elegant celebration environment.',
      testimonialsTitle: 'Bride feedback',
      testimonials: [
        {
          name: 'Sarah Al-Ahmad',
          role: 'Happy bride',
          text: "The women's section felt beautiful and well managed. The decor was elegant and the service flow was calm and professional.",
          rating: 5,
        },
        {
          name: 'Noura Al-Saad',
          role: 'Happy bride',
          text: 'A lovely experience from beginning to end. The lighting, decor, and hospitality all felt polished and suitable for the occasion.',
          rating: 5,
        },
      ],
      ctaTitle: 'Ready to reserve your occasion?',
      ctaDescription:
        'Let us help you plan the day with more clarity and a smoother start from the first conversation.',
      ctaButton: 'Reserve Now',
      modalAlt: "Women's section preview",
      conversion: {
        tone: 'rose',
        eyebrow: 'Privacy and Elegance for the Bride',
        title: "The women's section is designed for clients who want elegance and comfort together",
        description:
          "Clients looking at the women's hall usually care about privacy, visual softness, smooth service, and how welcomed the guests will feel throughout the event.",
        assuranceTitle: 'What makes the decision easier for the bride and family?',
        summary:
          'From seating layout to stage, lighting, and hospitality, each element is shaped to create an elegant and comfortable atmosphere for the bride and her guests.',
        stepsTitle: "How do we prepare the women's celebration professionally?",
        ctaTitle: 'Build your booking decision on clarity and comfort from the start',
        ctaDescription:
          'If you are comparing options, our team can help you understand what fits your guest count, celebration style, and the atmosphere you want to create.',
        highlights: [
          { title: 'Elegant privacy', description: 'The setup respects guest comfort while creating a refined atmosphere for the bride and attendees.' },
          { title: 'Detail-led service', description: 'Reception, hospitality, stage, and lighting all work together to support one complete experience.' },
          { title: 'Flexible personalization', description: "The hall atmosphere can be shaped to match the bride's taste and event identity." },
        ],
        assurances: [
          'A clear explanation of the hall layout and service structure before confirmation.',
          'Support in aligning guest count, event tone, and visual direction.',
          'An experience designed to feel polished, calm, and well organized throughout the occasion.',
        ],
        steps: [
          { label: '01', title: 'Understand the event style', description: "We start with the bride's priorities, guest count, and desired atmosphere." },
          { label: '02', title: 'Align the setup', description: 'We help connect stage, decor, hospitality, and lighting into one clear direction.' },
          { label: '03', title: 'Move into confirmation', description: 'Once the full picture feels right, we proceed with booking and preparation.' },
        ],
        primaryAction: { label: 'Complete Booking', href: '/booking' },
        secondaryAction: { label: 'Call Us Now', href: 'tel:0553335623' },
      },
    },
  });

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground videoSrc={womenHeroVideo.src} posterSrc={womenHeroVideo.posterSrc} overlayOpacity={0.3} />

        <div className="relative z-10 px-4 pt-6 text-center sm:pt-20">
          <AnimatedSection>
            <div className="mb-4 flex items-center justify-center gap-2">
              <Sparkles className="text-yellow-400" size={20} />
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
                <Heart size={20} />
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
            <AnimatedSection animation="slideRight">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src="/images/womens-hall.jpg"
                    alt={content.heroTitle}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-2xl bg-gradient-to-br from-pink-500/30 to-purple-500/30" />
                <div className="absolute -right-6 -top-6 -z-10 h-24 w-24 rounded-2xl bg-gradient-to-br from-pink-500/30 to-purple-500/30" />
                <div className="absolute -bottom-4 right-8 flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 font-bold text-white">
                  <Crown size={20} />
                  {content.luxuryBadge}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideLeft" delay={0.2}>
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

      <section className="bg-[#0D0D0D] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap justify-center gap-2 sm:mb-8">
            {[
              { id: 'services', label: content.tabs.services, icon: Sparkles },
              { id: 'decor', label: content.tabs.decor, icon: Palette },
              { id: 'gallery', label: content.tabs.gallery, icon: Camera },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'services' | 'decor' | 'gallery')}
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

            {activeTab === 'decor' && (
              <AnimatedSection>
                <div className="mb-8 text-center">
                  <h3 className="mb-2 text-2xl font-bold gold-text">{content.decorTitle}</h3>
                  <p className="text-white/60">{content.decorDescription}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {content.decorOptions.map((option) => (
                    <div
                      key={option.title}
                      className="group rounded-xl border border-white/10 bg-white/5 p-6 text-center transition-all hover:border-yellow-400/50"
                    >
                      <Flower2 className="mx-auto mb-4 text-yellow-400 transition-transform group-hover:scale-110" size={40} />
                      <h4 className="mb-2 font-medium text-white">{option.title}</h4>
                      <p className="text-sm text-white/60">{option.desc}</p>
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

      <section className="relative bg-[#1A1A1A] py-14 sm:py-20">
        <VideoBackground videoSrc={womenFeatureVideo.src} posterSrc={womenFeatureVideo.posterSrc} overlayOpacity={0.7} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <Sparkle className="mx-auto mb-4 text-yellow-400" size={40} />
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
                <source src={womenFeatureVideo.src} type="video/mp4" />
              </video>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <Heart className="mx-auto mb-4 text-yellow-400" size={40} />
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
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-500 font-bold text-white">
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
        content={content.conversion as typeof pageConversionThemes.women}
        className="bg-[#1A1A1A]"
      />

      <section className="bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-pink-500/10 py-14 sm:py-20">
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
              <Heart size={20} />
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

export default WomenSection;
