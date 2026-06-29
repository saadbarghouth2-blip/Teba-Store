import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import { Check, Coffee, GlassWater, CupSoda, Flame, Droplets, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MenSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const services = [
    { icon: Coffee, key: 'coffee' },
    { icon: GlassWater, key: 'juice' },
    { icon: CupSoda, key: 'tea' },
    { icon: Flame, key: 'incense' },
    { icon: Droplets, key: 'soap' },
    { icon: Users, key: 'staff' },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;

    if (!section || !card) return;

    const serviceItems = card.querySelectorAll('.service-item');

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
        serviceItems,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, stagger: 0.05, ease: 'none', duration: 0.2 }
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

  return (
    <section
      ref={sectionRef}
      id="men"
      className="section-container z-[70]"
    >
      <GlassCard ref={cardRef} className="max-w-5xl mx-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="/images/mens-hall.jpg"
                alt="Men's Section"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl -z-10" />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-6">
              {t('men.title')}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mb-8" />

            <p className="text-white/80 mb-6">{t('men.description')}</p>

            <div className="space-y-3">
              {services.map(({ icon: Icon, key }) => (
                <div
                  key={key}
                  className="service-item flex items-center gap-3 text-white/90"
                >
                  <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-yellow-400" />
                  </div>
                  <Icon size={18} className="text-yellow-400 flex-shrink-0" />
                  <span className="text-sm md:text-base">{t(`men.${key}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  );
};

export default MenSection;
