import type { ReactNode } from 'react';
import { forwardRef } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className = '' }, ref) => {
    return (
      <div
        ref={ref}
        className={`glass-card p-8 md:p-12 ${className}`}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

export default GlassCard;
