
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, Award, Calendar, Car, ChefHat, ChevronDown, Clock, Crown, Gem, Heart, Mail, MapPin, Palette, Phone, Settings, Sparkles, Star, Users } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import VideoBackground from '../components/VideoBackground';
import AnimatedSection from '../components/AnimatedSection';
import CountUp from '../components/CountUp';
import InteractiveCard from '../components/InteractiveCard';
import ImmersiveMediaShowcase from '../components/ImmersiveMediaShowcase';
import PageConversionSection from '../components/PageConversionSection';
import { mediaImages, mediaVideos } from '../data/mediaLibrary';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const { i18n } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo('.hero-badge', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .fromTo('.hero-title', { opacity: 0, y: 50, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hero-subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo('.hero-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-buttons', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hero-stats', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const content = pickLocalized(i18n.language, {
    ar: {
      hero: {
        badge: 'Luxury Events Venue',
        title: 'قصر طيبة',
        subtitle: 'للاحتفالات والمناسبات الفاخرة',
        description: 'وجهتك المثالية لإقامة أفراحك ومناسباتك الخاصة في مدينة جدة. نقدم لك تجربة فريدة تجمع بين الفخامة والأناقة والخدمة المتميزة.',
        book: 'احجز الآن',
        watch: 'شاهد الفيديو',
      },
      stats: [
        { number: 500, suffix: '+', label: 'مناسبة ناجحة' },
        { number: 50000, suffix: '+', label: 'ضيف سعيد' },
        { number: 4, suffix: '+', label: 'سنوات خبرة' },
        { number: 98, suffix: '%', label: 'نسبة الرضا' },
      ],
      about: {
        badge: 'من نحن',
        title: 'قصة قصر طيبة',
        body1: 'تأسس قصر طيبة في عام 2020 بهدف تقديم تجربة فريدة لإقامة المناسبات في مدينة جدة. منذ ذلك الحين، أصبحنا الوجهة المفضلة للعائلات التي تبحث عن الفخامة والتميز.',
        body2: 'نؤمن بأن كل مناسبة هي ذكرى تستحق أن تكون استثنائية، لذلك نحرص على تقديم أعلى مستويات الجودة في كل التفاصيل، من الديكور إلى الطعام إلى الخدمة.',
        tags: ['جودة عالمية', 'خدمة متميزة', 'أسعار تنافسية', 'موقع مميز'],
        cta: 'اكتشف المزيد عن قصتنا',
        award: 'أفضل قصر في جدة 2024',
      },
      featuresTitle: 'ما يميز قصر طيبة',
      featuresSubtitle: 'نقدم لك تجربة فريدة من نوعها تجمع بين الفخامة والجودة والخدمة المتميزة',
      featuresBadge: 'لماذا نحن',
      features: [
        { icon: MapPin, title: 'موقع استراتيجي مميز', desc: 'على طريق الحرمين مباشرة، 5 دقائق من مطار الملك عبد العزيز الدولي. سهولة الوصول من جميع مناطق جدة.' },
        { icon: Car, title: 'موقف سيارات ضخم', desc: 'بدروم فاخر يتسع لـ 250 سيارة مع خدمة صف السيارات المجانية على مدار الساعة.' },
        { icon: ChefHat, title: 'مطبخ احترافي عالمي', desc: 'طهاة محترفون ذوو خبرة عالمية. أشهى المأكولات السعودية والعالمية بأعلى معايير الجودة.' },
        { icon: Palette, title: 'ديكور فاخر فريد', desc: 'تصميم داخلي يجمع بين الأصالة السعودية والفخامة العالمية. إضاءة احترافية وتفاصيل ذهبية.' },
        { icon: Users, title: 'فريق خدمة متميز', desc: 'فريق متخصص من المحترفين يعملون بشغف لضمان نجاح مناسبتك من الألف إلى الياء.' },
        { icon: Settings, title: 'تخصيص كامل', desc: 'نصمم المناسبة حسب رغبتك واحتياجاتك. مرونة كاملة في اختيار الباقة والخدمات الإضافية.' },
      ],
      servicesBadge: 'خدماتنا',
      servicesTitle: 'كل ما تحتاجه لمناسبة ناجحة',
      servicesSubtitle: 'نقدم مجموعة شاملة من الخدمات لضمان نجاح مناسبتك',
      services: [
        { title: 'تخطيط المناسبات', desc: 'فريق متخصص في تخطيط وتنظيم جميع أنواع المناسبات', image: '/images/gallery-1.jpg' },
        { title: 'الضيافة والطعام', desc: 'أشهى المأكولات والحلويات بإشراف طهاة محترفين', image: '/images/gallery-4.jpg' },
        { title: 'التنسيق والديكور', desc: 'تصاميم فاخرة تناسب جميع الأذواق والمناسبات', image: '/images/gallery-3.jpg' },
        { title: 'الترفيه والفقرات', desc: 'دي جي، إضاءة، تأثيرات بصرية، وفقرات ترفيهية', image: '/images/gallery-5.jpg' },
      ],
      servicesCta: 'استكشف جميع خدماتنا',
      showcase: {
        eyebrow: 'Cinematic Venue Experience',
        title: 'كل الصور والفيديوهات صارت جزءا من التجربة الرئيسية',
        description: 'طورنا عرض الميديا في الصفحة الرئيسية ليظهر المكان بحركة مستمرة، فيديوهات تعمل تلقائيا، وصور تتحرك بتأثيرات تفاعلية تعطي إحساسا عالميا من أول زيارة.',
        cta: 'ادخل إلى معرض الوسائط الكامل',
      },
      testimonialsTitle: 'آراء عملائنا',
      testimonialsSubtitle: 'ما يقوله عملاؤنا عن تجربتهم مع قصر طيبة',
      testimonials: [
        { name: 'سارة الأحمد', role: 'عروس', text: 'تجربة لا تُنسى! القصر فاخر جداً والخدمة ممتازة. فريق العمل محترف ويهتم بأدق التفاصيل. أنصح الجميع بحجز مناسباتهم هنا.', rating: 5, event: 'حفل زفاف' },
        { name: 'محمد العلي', role: 'عريس', text: 'أفضل مكان للاحتفالات في جدة. الفريق محترف والطعام لذيذ جداً. قسم الرجال مميز بارتفاعه وديكوره الفاخر. شكراً قصر طيبة!', rating: 5, event: 'حفل زفاف' },
        { name: 'نورة السعد', role: 'عروس', text: 'حفل زفافي كان مثالياً بفضل قصر طيبة. الديكور رائع، والخدمة ممتازة، والطعام شهي. فريق العمل كان متعاون جداً.', rating: 5, event: 'حفل زفاف' },
      ],
      partnersTitle: 'شركاء النجاح',
      partners: ['فنادق الهيلتون', 'مجموعة الفيصلية', 'قصر اليمامة', 'فندق الريتز كارلتون', 'مجموعة ماريوت', 'فندق الفورسيزونز'],
      finalCta: {
        title: 'جاهز لحجز مناسبتك؟',
        description: 'دعنا نساعدك في تخطيط يومك الخاص. تواصل معنا الآن واحصل على استشارة مجانية وعروض حصرية للحجز المبكر.',
        button: 'احجز الآن',
      },
      footerPresence: 'متواجدون 24/7',
      close: 'إغلاق',
      conversion: pageConversionThemes.home,
    },
    en: {
      hero: {
        badge: 'Luxury Events Venue',
        title: 'Qasr Tayiba',
        subtitle: 'For Luxury Celebrations and Events',
        description: 'Your ideal destination for weddings, receptions, and private occasions in Jeddah, combining elegance, hospitality, and polished event execution.',
        book: 'Book Now',
        watch: 'Watch Video',
      },
      stats: [
        { number: 500, suffix: '+', label: 'Successful Events' },
        { number: 50000, suffix: '+', label: 'Happy Guests' },
        { number: 4, suffix: '+', label: 'Years of Experience' },
        { number: 98, suffix: '%', label: 'Satisfaction Rate' },
      ],
      about: {
        badge: 'About Us',
        title: 'The Story of Qasr Tayiba',
        body1: 'Qasr Tayiba was created to offer a more refined celebration experience in Jeddah, blending venue elegance with organized event support.',
        body2: 'We believe every occasion deserves to feel exceptional, so we focus on quality in the details that guests remember most: atmosphere, hospitality, decor, and service flow.',
        tags: ['Premium Quality', 'Refined Service', 'Flexible Packages', 'Prime Location'],
        cta: 'Discover More About Our Story',
        award: 'Top Luxury Venue in Jeddah 2024',
      },
      featuresTitle: 'What Makes Qasr Tayiba Stand Out',
      featuresSubtitle: 'We combine atmosphere, organization, and hospitality in one complete event destination.',
      featuresBadge: 'Why Us',
      features: [
        { icon: MapPin, title: 'Prime Strategic Location', desc: 'Directly on Haramain Road and just minutes from King Abdulaziz International Airport for easier guest access.' },
        { icon: Car, title: 'Large Parking Capacity', desc: 'A spacious basement parking area for up to 250 cars with valet-style guest convenience.' },
        { icon: ChefHat, title: 'Professional Culinary Team', desc: 'Experienced chefs deliver Saudi and international hospitality with consistent quality.' },
        { icon: Palette, title: 'Distinctive Luxury Decor', desc: 'An interior direction that balances local elegance with a polished high-end atmosphere.' },
        { icon: Users, title: 'Dedicated Service Team', desc: 'A professional team supports the event journey from planning to on-site delivery.' },
        { icon: Settings, title: 'Flexible Customization', desc: 'Packages and event details can be shaped around your priorities and event style.' },
      ],
      servicesBadge: 'Our Services',
      servicesTitle: 'Everything You Need for a Strong Event Experience',
      servicesSubtitle: 'We bring planning, hospitality, decor, and support together under one organized venue experience.',
      services: [
        { title: 'Event Planning', desc: 'A team dedicated to structuring and coordinating the event journey clearly and professionally.', image: '/images/gallery-1.jpg' },
        { title: 'Hospitality & Dining', desc: 'Curated hospitality options that help create a memorable impression for your guests.', image: '/images/gallery-4.jpg' },
        { title: 'Styling & Decor', desc: 'Visual setups that can be adapted to the tone and identity of each celebration.', image: '/images/gallery-3.jpg' },
        { title: 'Entertainment & Atmosphere', desc: 'Lighting, sound, and show elements that strengthen the event mood and visual presence.', image: '/images/gallery-5.jpg' },
      ],
      servicesCta: 'Explore All Services',
      showcase: {
        eyebrow: 'Cinematic Venue Experience',
        title: 'The full media library now lives inside the homepage experience',
        description: 'We expanded the homepage media experience so visitors can see the venue through motion, visual layering, and a richer first impression.',
        cta: 'Open the Full Media Gallery',
      },
      testimonialsTitle: 'Client Testimonials',
      testimonialsSubtitle: 'What clients say about their experience with Qasr Tayiba',
      testimonials: [
        { name: 'Sarah Al-Ahmad', role: 'Bride', text: 'An unforgettable experience. The venue felt luxurious, the service was polished, and the team cared about every detail.', rating: 5, event: 'Wedding Reception' },
        { name: 'Mohammed Al-Ali', role: 'Groom', text: 'One of the best celebration venues in Jeddah. The team was professional, the food was excellent, and the atmosphere was impressive.', rating: 5, event: 'Wedding Reception' },
        { name: 'Noura Al-Saad', role: 'Bride', text: 'My wedding felt beautifully organized from start to finish. The decor, hospitality, and support were all outstanding.', rating: 5, event: 'Wedding Reception' },
      ],
      partnersTitle: 'Trusted Hospitality References',
      partners: ['Hilton Hotels', 'Al Faisaliah Group', 'Al Yamama Palace', 'The Ritz-Carlton', 'Marriott Group', 'Four Seasons'],
      finalCta: {
        title: 'Ready to book your occasion?',
        description: 'Let us help you plan the day with more clarity. Contact us now for a tailored consultation and early-booking guidance.',
        button: 'Book Now',
      },
      footerPresence: 'Available 24/7',
      close: 'Close',
      conversion: {
        tone: 'gold',
        eyebrow: 'Elegant Booking Journey',
        title: 'We turn your first inquiry into a well-organized event',
        description:
          'We help you see the full picture from the start, so your booking decision is based on clarity and confidence instead of guesswork.',
        assuranceTitle: 'What gives clients confidence from the first conversation?',
        summary:
          'We start by understanding your event type, guest count, and service needs, then guide you toward the most suitable hall and package with clear recommendations.',
        stepsTitle: 'How does the booking journey work?',
        ctaTitle: 'Start your booking with a clear next step',
        ctaDescription:
          'Whether you are only exploring or ready to confirm, our team can turn your requirement into a clear offer and an organized plan.',
        highlights: [
          { title: 'Fast response', description: 'We answer professionally and give you a direct view of availability and the most relevant options.' },
          { title: 'Structured offer', description: 'We explain what is included so you can compare confidently and without confusion.' },
          { title: 'Reliable execution', description: 'Our team follows the operational details to deliver the level of event you expect.' },
        ],
        assurances: [
          'A clear explanation of what the offer includes before confirmation.',
          'Flexible service planning based on your event type and budget.',
          'Organized follow-up that reduces pressure before the event day.',
        ],
        steps: [
          { label: '01', title: 'Understand your needs', description: 'We gather the core details of your occasion, guest count, and preferred style.' },
          { label: '02', title: 'Recommend the right fit', description: 'We suggest the hall, package, and services that genuinely fit your event.' },
          { label: '03', title: 'Confirm and prepare', description: 'Once agreed, we organize the details, timing, and preparations for your event.' },
        ],
        primaryAction: { label: 'Book Your Date', href: '/booking' },
        secondaryAction: { label: 'Call Customer Care', href: 'tel:0553335623' },
      },
    },
  });

  const homeMediaImages = mediaImages.slice(0, 24);
  const homeHeroVideo = { src: '/images/RYSI3119.MP4', posterSrc: '' };
  const homeShowcaseHeroVideo = mediaVideos[15] ?? mediaVideos[3];
  const homeShowcaseSideVideos = [
    mediaVideos[13],
    mediaVideos[14],
    mediaVideos[16],
  ].filter((video): video is (typeof mediaVideos)[number] => Boolean(video));

  return (
    <div className="overflow-hidden">
      <section ref={heroRef} className="relative flex min-h-[90vh] items-center justify-center sm:min-h-screen">
        <VideoBackground videoSrc={homeHeroVideo.src} posterSrc={homeHeroVideo.posterSrc} overlayOpacity={0.3} />
        {/* AI-quality gold dust particles */}
        <ParticleBackground count={60} />
        {/* Ambient cinematic glow */}
        <div className="hero-glow" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-10 text-center sm:pt-20">
          <div className="hero-badge mb-3 flex items-center justify-center gap-2 sm:mb-6">
            <Sparkles className="text-yellow-400 animate-float" size={16} />
            <span className="animate-pulse-gold animate-float rounded-full bg-yellow-400/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-yellow-400 sm:px-4 sm:py-2 sm:text-sm sm:tracking-widest">
              {content.hero.badge}
            </span>
            <Sparkles className="text-yellow-400 animate-float" style={{ animationDelay: '0.4s' }} size={16} />
          </div>

          <h1 className="hero-title mb-3 text-3xl font-bold text-shimmer sm:text-6xl md:text-7xl lg:text-8xl">{content.hero.title}</h1>
          <p className="hero-subtitle mb-2 text-base text-white/90 sm:text-2xl md:text-3xl">{content.hero.subtitle}</p>
          <p className="hero-desc mx-auto mb-5 max-w-2xl text-xs leading-6 text-white/70 sm:mb-8 sm:text-lg sm:leading-relaxed">{content.hero.description}</p>

          <div className="hero-buttons mb-5 flex flex-col items-center justify-center gap-2.5 sm:mb-12 sm:flex-row sm:gap-4">
            <Link
              to="/booking"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-all hover:from-yellow-400 hover:to-yellow-500 sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
            >
              <Calendar size={18} />
              {content.hero.book}
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="hero-stats mx-auto grid max-w-3xl grid-cols-2 gap-2 md:grid-cols-4 sm:gap-4">
            {content.stats.map((stat) => (
              <div key={stat.label} className="shimmer-border rounded-xl border border-white/10 bg-white/5 p-2.5 text-center backdrop-blur-sm sm:p-4">
                <div className="text-xl sm:text-3xl font-bold gold-text">
                  <CountUp end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-white/60 text-[10px] sm:text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-yellow-400" size={32} />
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-10 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <AnimatedSection animation="slideRight">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img src="/images/gallery-1.jpg" alt="Qasr Tayiba" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-yellow-500/30 to-yellow-600/30 rounded-2xl -z-10" />
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-yellow-500/30 to-yellow-600/30 rounded-2xl -z-10" />
                <div className="absolute -bottom-4 right-8 bg-yellow-500 text-[#1A1A1A] px-6 py-3 rounded-full font-bold flex items-center gap-2">
                  <Award size={20} />
                  {content.about.award}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideLeft" delay={0.2}>
              <div className="flex items-center gap-2 mb-4">
                <Gem className="text-yellow-400" size={24} />
                <span className="text-yellow-400 text-sm font-medium tracking-wider uppercase">{content.about.badge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gold-text mb-6">{content.about.title}</h2>
              <p className="text-white/80 text-lg leading-relaxed mb-6">{content.about.body1}</p>
              <p className="text-white/60 leading-relaxed mb-8">{content.about.body2}</p>
              <div className="flex flex-wrap gap-4 mb-8">
                {content.about.tags.map((item) => (
                  <span key={item} className="px-4 py-2 bg-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium border border-yellow-400/30">
                    {item}
                  </span>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors font-medium">
                {content.about.cta}
                <ArrowLeft size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0D0D0D] py-10 sm:py-20">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212,175,55,0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="mb-12 text-center sm:mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Crown className="text-yellow-400" size={24} />
              <span className="text-yellow-400 text-sm font-medium tracking-wider uppercase">{content.featuresBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gold-text mb-4">{content.featuresTitle}</h2>
            <p className="text-white/60 max-w-2xl mx-auto">{content.featuresSubtitle}</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {content.features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.1}>
                <InteractiveCard className="group h-full rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-yellow-400/50 sm:rounded-2xl sm:p-8">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 transition-all duration-300 group-hover:scale-110 group-hover:from-yellow-500/30 group-hover:to-yellow-600/30 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-xl">
                    <feature.icon className="text-yellow-400" size={22} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-yellow-400 transition-colors sm:text-xl sm:mb-3">{feature.title}</h3>
                  <p className="text-white/60 text-xs leading-relaxed sm:text-sm">{feature.desc}</p>
                </InteractiveCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-10 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center sm:mb-16">
            <span className="text-yellow-400 text-sm font-medium tracking-wider uppercase mb-4 block">{content.servicesBadge}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gold-text mb-4">{content.servicesTitle}</h2>
            <p className="text-white/60 max-w-2xl mx-auto">{content.servicesSubtitle}</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.services.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <div className="group relative overflow-hidden rounded-2xl">
                  <div className="aspect-[16/9]">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">{service.title}</h3>
                    <p className="text-white/70 text-sm sm:text-base">{service.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-yellow-400 text-yellow-400 rounded-full font-semibold hover:bg-yellow-400 hover:text-[#1A1A1A] transition-all"
            >
              {content.servicesCta}
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      <ImmersiveMediaShowcase
        className="bg-[#0D0D0D]"
        heroVideo={homeShowcaseHeroVideo}
        sideVideos={homeShowcaseSideVideos}
        images={homeMediaImages}
      />

      <section className="bg-[#1A1A1A] py-10 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center sm:mb-16">
            <Heart className="mx-auto text-yellow-400 mb-4" size={40} />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gold-text mb-4">{content.testimonialsTitle}</h2>
            <p className="text-white/60 max-w-2xl mx-auto">{content.testimonialsSubtitle}</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 sm:gap-6">
            {content.testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.1}>
                <div className="h-full rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-yellow-400/30 sm:rounded-2xl sm:p-8">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={14} />
                    ))}
                  </div>
                  <p className="text-white/80 leading-relaxed mb-4 text-xs sm:mb-6 sm:text-base">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-[#1A1A1A] font-bold text-sm sm:w-12 sm:h-12">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm sm:text-base">{testimonial.name}</div>
                      <div className="text-white/60 text-xs">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <span className="text-[10px] text-yellow-400 bg-yellow-400/10 px-2.5 py-1 rounded-full sm:text-xs">{testimonial.event}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>



      <PageConversionSection content={content.conversion as typeof pageConversionThemes.home} className="bg-[#141414]" />

      <section className="bg-gradient-to-r from-yellow-500/10 via-yellow-600/10 to-yellow-500/10 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Sparkles className="mx-auto text-yellow-400 mb-6" size={48} />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">{content.finalCta.title}</h2>
            <p className="text-white/60 mb-8 max-w-2xl mx-auto text-sm sm:text-base">{content.finalCta.description}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-full font-semibold text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                {content.finalCta.button}
              </Link>
              <a
                href="tel:0553335623"
                className="w-full sm:w-auto px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:border-yellow-400 hover:text-yellow-400 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                0553335623
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-8 bg-[#0D0D0D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12">
            <a href="tel:0553335623" className="flex items-center gap-2 text-white/60 hover:text-yellow-400 transition-colors">
              <Phone size={18} />
              <span className="text-sm">0553335623</span>
            </a>
            <a href="mailto:info@qasrtayiba.com" className="flex items-center gap-2 text-white/60 hover:text-yellow-400 transition-colors">
              <Mail size={18} />
              <span className="text-sm">info@qasrtayiba.com</span>
            </a>
            <div className="flex items-center gap-2 text-white/60">
              <Clock size={18} />
              <span className="text-sm">{content.footerPresence}</span>
            </div>
          </div>
        </div>
      </section>

      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setShowVideoModal(false)}>
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute -top-12 left-1/2 -translate-x-1/2 text-white hover:text-yellow-400 transition-colors"
            >
              {content.close}
            </button>
            <video autoPlay controls className="w-full rounded-2xl" onClick={(e) => e.stopPropagation()}>
              <source src={homeHeroVideo.src} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
