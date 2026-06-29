import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;

    if (!section || !card) return;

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
      id="about"
      className="section-container z-20"
    >
      <GlassCard ref={cardRef} className="max-w-4xl mx-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-6">
            {t('about.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mx-auto mb-8" />
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            {t('about.description')}
          </p>
        </div>
      </GlassCard>
    </section>
  );
};

export default AboutSection;
