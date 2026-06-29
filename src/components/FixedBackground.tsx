import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FixedBackground = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPercent = (clientX / innerWidth - 0.5) * 2;
      const yPercent = (clientY / innerHeight - 0.5) * 2;
      
      gsap.to(bgRef.current, {
        x: xPercent * -15,
        y: yPercent * -15,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={bgRef}
      className="fixed-background"
      style={{
        backgroundImage: `url('/images/palace-exterior.jpg')`,
      }}
    />
  );
};

export default FixedBackground;
