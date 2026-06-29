import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';
import VideoBackground from '../components/VideoBackground';
import { mediaVideos } from '../data/mediaLibrary';
import { localizeMediaVideos } from '../lib/mediaLocale';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const { t, i18n } = useTranslation();
  const localizedVideos = localizeMediaVideos(mediaVideos, i18n.language);
  const heroVideo = localizedVideos[7] ?? localizedVideos[0];

  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      '.testimonial-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: testimonialsRef.current,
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
      testimonials: [
        { name: 'سارة الأحمد', role: 'عروس', text: 'تجربة رائعة! القصر فاخر والخدمة ممتازة. أنصح الجميع بحجز مناسباتهم هنا. فريق العمل محترف جداً ويهتم بأدق التفاصيل.', rating: 5, event: 'حفل زفاف' },
        { name: 'محمد العلي', role: 'عريس', text: 'أفضل مكان للاحتفالات في جدة. الفريق محترف والطعام لذيذ جداً. قسم الرجال مميز بارتفاعه وديكوره الفاخر.', rating: 5, event: 'حفل زفاف' },
        { name: 'نورة السعد', role: 'عروس', text: 'حفل زفافي كان مثالياً بفضل قصر طيبة. الديكور رائع، والخدمة ممتازة، والطعام لذيذ. شكراً لفريق العمل الرائع.', rating: 5, event: 'حفل زفاف' },
        { name: 'أحمد الخالد', role: 'صاحب مناسبة', text: 'احتفلت بتخرج ابنتي في قصر طيبة وكانت التجربة رائعة. التنظيم ممتاز والخدمة سريعة. أنصح به بشدة.', rating: 5, event: 'حفل تخرج' },
        { name: 'فاطمة الحربي', role: 'عميلة', text: 'قمت بحجز قسم النساء لمناسبة عائلية وكان كل شيء مثالياً. الديكور أنيق والطعام شهي. شكراً لكم!', rating: 5, event: 'مناسبة عائلية' },
        { name: 'عبدالله القحطاني', role: 'عريس', text: 'من أفضل القصور التي زرتها في جدة. النظافة، التنظيم، الخدمة، الطعام... كل شيء على أعلى مستوى.', rating: 5, event: 'حفل زفاف' },
      ],
      stats: [
        { number: '500+', label: 'مناسبة ناجحة' },
        { number: '4.9', label: 'متوسط التقييم' },
        { number: '98%', label: 'نسبة الرضا' },
        { number: '1000+', label: 'عميل سعيد' },
      ],
      ctaTitle: 'شاركنا تجربتك',
      ctaDescription: 'نحن نقدر رأيك ونود سماع تجربتك معنا. شاركنا رأيك لنساعدنا في التحسين المستمر.',
      conversion: pageConversionThemes.testimonials,
    },
    en: {
      testimonials: [
        { name: 'Sarah Al-Ahmad', role: 'Bride', text: 'A wonderful experience. The venue felt luxurious, the service was excellent, and the team paid attention to every detail.', rating: 5, event: 'Wedding Reception' },
        { name: 'Mohammed Al-Ali', role: 'Groom', text: "One of the best celebration venues in Jeddah. The team was professional, the food was excellent, and the men's section looked impressive.", rating: 5, event: 'Wedding Reception' },
        { name: 'Noura Al-Saad', role: 'Bride', text: 'My wedding felt beautifully organized from start to finish. The decor, hospitality, and overall support were all exceptional.', rating: 5, event: 'Wedding Reception' },
        { name: 'Ahmed Al-Khalid', role: 'Event Host', text: "We hosted my daughter's graduation here and the experience was seamless. The organization was strong and the service was quick and polished.", rating: 5, event: 'Graduation Event' },
        { name: 'Fatimah Al-Harbi', role: 'Client', text: "I booked the women's section for a family gathering and everything felt elegant and well managed. The food and decor were excellent.", rating: 5, event: 'Family Gathering' },
        { name: 'Abdullah Al-Qahtani', role: 'Groom', text: 'Clean, organized, and professional. The hospitality and overall quality were consistently strong across the entire event.', rating: 5, event: 'Wedding Reception' },
      ],
      stats: [
        { number: '500+', label: 'Successful Events' },
        { number: '4.9', label: 'Average Rating' },
        { number: '98%', label: 'Satisfaction Rate' },
        { number: '1000+', label: 'Happy Clients' },
      ],
      ctaTitle: 'Share your experience',
      ctaDescription: 'We value client feedback and would love to hear about your experience with us. Your review helps us improve continuously.',
      conversion: {
        tone: 'rose',
        eyebrow: 'Social Proof That Matters',
        title: 'Past client experiences give new clients stronger confidence to book',
        description:
          'Testimonials are not decorative extras, they are practical proof of service quality, hospitality, and organized execution.',
        assuranceTitle: 'How do recommendations influence booking decisions?',
        summary:
          'Every positive review and documented experience helps new visitors feel that they are relying on proven results, not just marketing language.',
        stepsTitle: "How do clients benefit from other people's feedback?",
        ctaTitle: 'Let past experiences help you decide with more confidence',
        ctaDescription:
          'If these stories match what you are looking for, the next step is simple: contact us or begin your booking request.',
        highlights: [
          { title: 'Practical proof of quality', description: 'Testimonials reveal what clients actually experienced on the ground.' },
          { title: 'A strong impression before visiting', description: 'You can understand the service level before seeing the venue yourself.' },
          { title: 'Less fear in the decision', description: 'Reliable feedback makes the booking step feel safer and more informed.' },
        ],
        assurances: [
          'A range of testimonials covering different event types and client profiles.',
          'Real reflections on service, food, decor, and overall organization.',
          'Client feedback used as a bridge of trust between new visitors and the venue.',
        ],
        steps: [
          { label: '01', title: 'Read similar experiences', description: 'Start with the reviews closest to your event type or expectations.' },
          { label: '02', title: 'Notice repeated strengths', description: 'You will see recurring praise for service, hospitality, and organization.' },
          { label: '03', title: 'Start your own experience', description: 'From here, we can move with you into consultation or booking.' },
        ],
        primaryAction: { label: 'Start Booking', href: '/booking' },
        secondaryAction: { label: 'Contact Us', href: '/contact' },
      },
    },
  });

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[22vh] items-center justify-center overflow-hidden sm:h-[40vh]">
        <VideoBackground
          videoSrc={heroVideo.src}
          posterSrc={heroVideo.posterSrc}
          overlayOpacity={0.82}
        />
        <div className="relative z-10 text-center px-4">
          <Quote className="mx-auto text-yellow-400 mb-4" size={48} />
          <h1 className="text-4xl md:text-6xl font-bold gold-text mb-4">{t('testimonials.page.title')}</h1>
          <p className="text-white/70 text-lg">{t('testimonials.page.subtitle')}</p>
        </div>
      </section>

      <section className="py-12 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {content.stats.map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-white/5 rounded-xl">
                <div className="text-3xl md:text-4xl font-bold gold-text mb-2">{stat.number}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={testimonialsRef} className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {content.testimonials.map((testimonial) => (
              <div
                key={`${testimonial.name}-${testimonial.event}`}
                className="testimonial-card p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-yellow-400/30 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={18} />
                  ))}
                </div>
                <p className="text-white/80 leading-relaxed mb-6">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-[#1A1A1A] font-bold">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="text-white font-medium">{testimonial.name}</div>
                      <div className="text-white/60 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                  <span className="text-xs text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
                    {testimonial.event}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageConversionSection content={content.conversion as typeof pageConversionThemes.testimonials} className="bg-[#101010]" />

      <section className="bg-gradient-to-r from-yellow-500/10 via-yellow-600/10 to-yellow-500/10 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle className="mx-auto text-yellow-400 mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.ctaTitle}</h2>
          <p className="text-white/60 mb-8 max-w-2xl mx-auto">{content.ctaDescription}</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-full font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all"
          >
            <MessageCircle size={20} />
            {t('testimonials.add')}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
