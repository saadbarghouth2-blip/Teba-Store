import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import {
  Plane,
  Route,
  TrendingUp,
  Car,
  Building2,
  MapPin,
  ChefHat,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const features = [
    { icon: Plane, key: 'airport' },
    { icon: Route, key: 'highway' },
    { icon: TrendingUp, key: 'elevation' },
    { icon: Car, key: 'parking' },
    { icon: Building2, key: 'new' },
    { icon: MapPin, key: 'access' },
    { icon: ChefHat, key: 'kitchen' },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const featuresContainer = featuresRef.current;

    if (!section || !card || !featuresContainer) return;

    const featureItems = featuresContainer.querySelectorAll('.feature-item');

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
        featureItems,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.05, ease: 'none', duration: 0.2 }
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
      id="features"
      className="section-container z-30"
    >
      <GlassCard ref={cardRef} className="max-w-5xl mx-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-6">
            {t('features.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mx-auto" />
        </div>

        <div
          ref={featuresRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
        >
          {features.map(({ icon: Icon, key }, index) => (
            <div
              key={key}
              className="feature-item flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                <Icon size={24} />
              </div>
              <p className="text-white/90 text-sm md:text-base">
                {t(`features.${key}`)}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
};

export default FeaturesSection;
