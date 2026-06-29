import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Star, Phone, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';
import VideoBackground from '../components/VideoBackground';
import { mediaVideos } from '../data/mediaLibrary';
import { localizeMediaVideos } from '../lib/mediaLocale';

gsap.registerPlugin(ScrollTrigger);

const Packages = () => {
  const { t, i18n } = useTranslation();
  const packagesRef = useRef<HTMLDivElement>(null);
  
  const localizedVideos = localizeMediaVideos(mediaVideos, i18n.language);
  const heroVideo = localizedVideos[3] ?? localizedVideos[0];

  useEffect(() => {
    gsap.fromTo(
      '.package-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: packagesRef.current,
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
      popular: 'الأكثر طلباً',
      bookNow: 'احجز الآن',
      additionalTitle: 'إضافات اختيارية',
      additionalSubtitle: 'يمكنك إضافة هذه الخدمات لأي باقة',
      options: [
        { title: 'تصوير فيديو احترافي', price: '3,000' },
        { title: 'فرقة موسيقية حية', price: '5,000' },
        { title: 'زهور إضافية', price: '2,000' },
        { title: 'كيكة إضافية', price: '1,500' },
        { title: 'ضيافة VIP', price: '4,000' },
        { title: 'إضاءة ليزر متقدمة', price: '2,500' },
      ],
      ctaTitle: 'هل تحتاج إلى مساعدة في الاختيار؟',
      ctaDescription: 'فريقنا جاهز لمساعدتك في اختيار الباقة المناسبة لمناسبتك',
      ctaButton: 'احجز استشارة مجانية',
      conversion: pageConversionThemes.packages,
    },
    en: {
      popular: 'Most Requested',
      bookNow: 'Book Now',
      additionalTitle: 'Optional Add-ons',
      additionalSubtitle: 'You can add these services to any package.',
      options: [
        { title: 'Professional video coverage', price: '3,000' },
        { title: 'Live music performance', price: '5,000' },
        { title: 'Additional floral styling', price: '2,000' },
        { title: 'Extra celebration cake', price: '1,500' },
        { title: 'VIP hospitality service', price: '4,000' },
        { title: 'Advanced laser lighting', price: '2,500' },
      ],
      ctaTitle: 'Need help choosing the right package?',
      ctaDescription: 'Our team can help you compare the options and choose the package that fits your event best.',
      ctaButton: 'Book a Free Consultation',
      conversion: {
        tone: 'emerald',
        eyebrow: 'Packages That Simplify Choice',
        title: 'Clear packages make comparison easier and booking faster',
        description:
          'When packages are easy to understand, clients can quickly see the real value and choose what best fits the event.',
        assuranceTitle: 'How do packages build confidence before booking?',
        summary:
          'We explain the structure of every package clearly, including where upgrades or adjustments can be made when needed.',
        stepsTitle: 'How do we help you choose the right package?',
        ctaTitle: 'Choose your package based on real needs, not guesswork',
        ctaDescription:
          'Our team can explain the differences between packages and help you invest your budget where it makes the strongest impact.',
        highlights: [
          { title: 'Clearer scope', description: 'You know exactly what is included in each package.' },
          { title: 'Flexible upgrades', description: 'Some elements can be adjusted easily to match the event better.' },
          { title: 'Value for budget', description: 'We help distribute the budget in a way that creates the best overall result.' },
        ],
        assurances: [
          'A clear breakdown of what each package includes and what can be added.',
          'Practical alternatives for clients who want stronger impact within a defined budget.',
          'Easy comparison between options to speed up decision-making.',
        ],
        steps: [
          { label: '01', title: 'Define the event level', description: 'We discuss the occasion, scale, and desired style before recommending a package.' },
          { label: '02', title: 'Compare packages clearly', description: 'We explain the real differences so you can see which option fits best.' },
          { label: '03', title: 'Approve the final offer', description: 'Once agreed, we organize the event details around the selected package.' },
        ],
        primaryAction: { label: 'Request Your Package', href: '/booking' },
        secondaryAction: { label: 'Call Us Directly', href: 'tel:0553335623' },
      },
    },
  });

  const packages = [
    {
      id: 'basic',
      title: 'packages.basic.title',
      price: '35,000',
      period: 'packages.basic.period',
      features: ['packages.features.women', 'packages.features.men', 'packages.features.catering', 'packages.features.decor'],
      popular: false,
    },
    {
      id: 'standard',
      title: 'packages.standard.title',
      price: '40,000',
      period: 'packages.standard.period',
      features: ['packages.features.women', 'packages.features.men', 'packages.features.catering', 'packages.features.decor', 'packages.features.dj'],
      popular: true,
    },
    {
      id: 'premium',
      title: 'packages.premium.title',
      price: '45,000',
      period: 'packages.premium.period',
      features: [
        'packages.features.women',
        'packages.features.men',
        'packages.features.catering',
        'packages.features.premium.decor',
        'packages.features.dj',
        'packages.features.lighting',
        'packages.features.photography',
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden sm:min-h-[85vh]">
        <VideoBackground
          videoSrc={heroVideo.src}
          posterSrc={heroVideo.posterSrc}
          overlayOpacity={0.82}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-6xl font-bold gold-text mb-3">{t('packages.page.title')}</h1>
          <p className="text-white/70 text-sm sm:text-lg">{t('packages.page.subtitle')}</p>
        </div>
      </section>

      <section ref={packagesRef} className="bg-[#1A1A1A] py-8 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 sm:gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`package-card relative rounded-2xl p-4 sm:p-8 ${
                  pkg.popular
                    ? 'bg-gradient-to-b from-yellow-500/20 to-yellow-600/10 border-2 border-yellow-400'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-500 text-[#1A1A1A] rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star size={14} fill="currentColor" />
                    {content.popular}
                  </div>
                )}

                <div className="text-center mb-5 sm:mb-8">
                  <h3 className="text-xl font-bold text-white mb-1.5 sm:text-2xl sm:mb-2">{t(pkg.title)}</h3>
                  <p className="text-white/60 text-xs mb-3 sm:text-sm sm:mb-4">{t(pkg.period)}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl md:text-5xl font-bold gold-text sm:text-4xl">{pkg.price}</span>
                    <span className="text-white/60 text-sm">{t('common.sar')}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-5 sm:mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-white/80 text-sm">
                      <Check className="text-yellow-400 flex-shrink-0" size={16} />
                      {t(feature)}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/booking"
                  className={`block w-full py-3 rounded-full text-center font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] hover:from-yellow-400 hover:to-yellow-500'
                      : 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#1A1A1A]'
                  }`}
                >
                  {content.bookNow}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-white/60 mt-8 text-sm">{t('packages.note')}</p>
        </div>
      </section>

      <section className="bg-gradient-to-r from-yellow-500/10 via-yellow-600/10 to-yellow-500/10 py-10 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="mx-auto text-yellow-400 mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('packages.custom.title')}</h2>
          <p className="text-white/60 mb-8 max-w-2xl mx-auto">{t('packages.custom.desc')}</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-full font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all"
          >
            <Phone size={20} />
            {t('packages.contact')}
          </Link>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-8 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text mb-4">{content.additionalTitle}</h2>
            <p className="text-white/60">{content.additionalSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.options.map((option) => (
              <div key={option.title} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <span className="text-white/80">{option.title}</span>
                <span className="text-yellow-400 font-semibold">+{option.price} {t('common.sar')}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageConversionSection content={content.conversion as typeof pageConversionThemes.packages} className="bg-[#111111]" />

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.ctaTitle}</h2>
          <p className="text-white/60 mb-8">{content.ctaDescription}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-full font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all"
            >
              {content.ctaButton}
            </Link>
            <a
              href="tel:0553335623"
              className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 rounded-full font-semibold hover:bg-yellow-400 hover:text-[#1A1A1A] transition-all flex items-center gap-2"
            >
              <Phone size={20} />
              0553335623
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
