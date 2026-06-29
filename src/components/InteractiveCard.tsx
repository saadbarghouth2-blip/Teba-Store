import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

const InteractiveCard = ({
  children,
  className = '',
  glowColor = 'rgba(212, 175, 55, 0.35)',
}: InteractiveCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 18;
    const rotateY = (centerX - x) / 18;

    gsap.to(card, {
      rotateX,
      rotateY,
      scale: 1.02,
      duration: 0.35,
      ease: 'power3.out',
      transformPerspective: 1200,
    });

    // Move glow to cursor position
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 140,
        y: y - 140,
        opacity: 1,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'expo.out',
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Cursor-tracking spotlight glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute z-0 h-[280px] w-[280px] rounded-full opacity-0"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 68%)`,
          filter: 'blur(18px)',
          willChange: 'transform, opacity',
        }}
      />
      {/* Card shine sweep on hover */}
      <div className="card-shine" />
      {children}
    </div>
  );
};

export default InteractiveCard;
