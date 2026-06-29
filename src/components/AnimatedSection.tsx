import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isConstrainedDevice } from '../lib/performance';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scale' | 'zoomUp' | 'glowIn' | 'none';
  delay?: number;
  duration?: number;
}

const AnimatedSection = ({
  children,
  className = '',
  animation = 'fadeUp',
  delay = 0,
  duration = 0.9,
}: AnimatedSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || animation === 'none') return;
    if (isConstrainedDevice()) {
      gsap.set(element, { clearProps: 'all', opacity: 1, x: 0, y: 0, scale: 1, filter: 'none' });
      return;
    }

    const animations: Record<string, { from: gsap.TweenVars; to: gsap.TweenVars }> = {
      fadeUp: {
        from: { opacity: 0, y: 44, filter: 'blur(6px)' },
        to:   { opacity: 1, y: 0,  filter: 'blur(0px)' },
      },
      fadeIn: {
        from: { opacity: 0, filter: 'blur(4px)' },
        to:   { opacity: 1, filter: 'blur(0px)' },
      },
      slideLeft: {
        from: { opacity: 0, x: -64, filter: 'blur(5px)' },
        to:   { opacity: 1, x: 0,   filter: 'blur(0px)' },
      },
      slideRight: {
        from: { opacity: 0, x: 64,  filter: 'blur(5px)' },
        to:   { opacity: 1, x: 0,   filter: 'blur(0px)' },
      },
      scale: {
        from: { opacity: 0, scale: 0.88, rotation: -1.5, filter: 'blur(4px)' },
        to:   { opacity: 1, scale: 1,    rotation: 0,    filter: 'blur(0px)' },
      },
      zoomUp: {
        from: { opacity: 0, y: 28, scale: 0.94, filter: 'blur(8px)' },
        to:   { opacity: 1, y: 0,  scale: 1,    filter: 'blur(0px)' },
      },
      glowIn: {
        from: { opacity: 0, scale: 0.96, filter: 'blur(10px) brightness(0.5)' },
        to:   { opacity: 1, scale: 1,    filter: 'blur(0px) brightness(1)' },
      },
    };

    const anim = animations[animation];
    const context = gsap.context(() => {
      gsap.fromTo(element, anim.from, {
        ...anim.to,
        duration,
        delay,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      });
    }, element);

    return () => {
      context.revert();
    };
  }, [animation, delay, duration]);

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
};

export default AnimatedSection;
