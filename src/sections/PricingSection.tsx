import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import { Calendar, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PricingSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;

    if (!section || !card) return;

    const priceCards = card.querySelectorAll('.price-card');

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
      .fromTo(
        priceCards,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.1, ease: 'none', duration: 0.2 }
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

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="section-container z-[80]"
    >
      <GlassCard ref={cardRef} className="max-w-5xl mx-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4">
            {t('pricing.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="price-card">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calendar className="text-yellow-400" size={24} />
              <h3 className="text-xl font-semibold text-white">
                {t('pricing.weekdays')}
              </h3>
            </div>
            <p className="text-white/60 text-sm mb-4">
              {t('pricing.sunday-wednesday')}
            </p>
            <div className="price-amount mb-2">
              35,000
            </div>
            <p className="text-yellow-400 font-medium">
              {t('pricing.currency')}
            </p>
          </div>

          <div className="price-card">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calendar className="text-yellow-400" size={24} />
              <h3 className="text-xl font-semibold text-white">
                {t('pricing.weekends')}
              </h3>
            </div>
            <p className="text-white/60 text-sm mb-4">
              {t('pricing.thursday-saturday')}
            </p>
            <div className="price-amount mb-2">
              40,000
            </div>
            <p className="text-yellow-400 font-medium">
              {t('pricing.currency')}
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-white/60 text-sm mb-4">{t('pricing.note')}</p>
          <button
            onClick={scrollToContact}
            className="gold-btn inline-flex items-center gap-2"
          >
            <Phone size={18} />
            {t('pricing.contact')}
          </button>
        </div>
      </GlassCard>
    </section>
  );
};

export default PricingSection;
