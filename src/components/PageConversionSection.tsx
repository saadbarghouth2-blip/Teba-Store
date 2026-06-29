import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  FileText,
  Heart,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Star,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { ConversionTheme } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';
import { cn } from '../lib/utils';
import AnimatedSection from './AnimatedSection';

type PageConversionSectionProps = {
  content: ConversionTheme;
  className?: string;
};

const toneStyles = {
  gold: {
    badge: 'border-yellow-400/25 bg-yellow-400/10 text-yellow-300',
    panel: 'border-yellow-400/15 hover:border-yellow-400/30',
    icon: 'bg-yellow-500/15 text-yellow-300',
    primaryButton:
      'bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#111111] hover:from-yellow-400 hover:to-yellow-500',
    secondaryButton:
      'border-yellow-400/40 text-yellow-200 hover:bg-yellow-400 hover:text-[#111111]',
    stepBorder: 'border-yellow-400/25',
    stepDot: 'bg-yellow-400 text-[#111111]',
    glow: 'from-yellow-500/20 via-transparent to-amber-500/20',
  },
  rose: {
    badge: 'border-rose-300/30 bg-rose-400/10 text-rose-200',
    panel: 'border-rose-300/20 hover:border-rose-300/35',
    icon: 'bg-rose-400/15 text-rose-200',
    primaryButton:
      'bg-gradient-to-r from-rose-400 to-pink-500 text-white hover:from-rose-300 hover:to-pink-400',
    secondaryButton:
      'border-rose-300/40 text-rose-100 hover:bg-rose-300 hover:text-[#111111]',
    stepBorder: 'border-rose-300/25',
    stepDot: 'bg-rose-300 text-[#111111]',
    glow: 'from-rose-400/25 via-transparent to-pink-500/20',
  },
  amber: {
    badge: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
    panel: 'border-amber-300/20 hover:border-amber-300/35',
    icon: 'bg-amber-400/15 text-amber-200',
    primaryButton:
      'bg-gradient-to-r from-amber-400 to-yellow-500 text-[#111111] hover:from-amber-300 hover:to-yellow-400',
    secondaryButton:
      'border-amber-300/40 text-amber-100 hover:bg-amber-300 hover:text-[#111111]',
    stepBorder: 'border-amber-300/25',
    stepDot: 'bg-amber-300 text-[#111111]',
    glow: 'from-amber-400/25 via-transparent to-yellow-500/20',
  },
  emerald: {
    badge: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
    panel: 'border-emerald-300/20 hover:border-emerald-300/35',
    icon: 'bg-emerald-400/15 text-emerald-200',
    primaryButton:
      'bg-gradient-to-r from-emerald-400 to-teal-500 text-[#111111] hover:from-emerald-300 hover:to-teal-400',
    secondaryButton:
      'border-emerald-300/40 text-emerald-100 hover:bg-emerald-300 hover:text-[#111111]',
    stepBorder: 'border-emerald-300/25',
    stepDot: 'bg-emerald-300 text-[#111111]',
    glow: 'from-emerald-400/25 via-transparent to-teal-500/20',
  },
  sky: {
    badge: 'border-sky-300/30 bg-sky-400/10 text-sky-200',
    panel: 'border-sky-300/20 hover:border-sky-300/35',
    icon: 'bg-sky-400/15 text-sky-200',
    primaryButton:
      'bg-gradient-to-r from-sky-400 to-cyan-500 text-[#111111] hover:from-sky-300 hover:to-cyan-400',
    secondaryButton:
      'border-sky-300/40 text-sky-100 hover:bg-sky-300 hover:text-[#111111]',
    stepBorder: 'border-sky-300/25',
    stepDot: 'bg-sky-300 text-[#111111]',
    glow: 'from-sky-400/25 via-transparent to-cyan-500/20',
  },
} as const;

const highlightIcons = [Sparkles, FileText, Shield];
const assuranceIcons = [CheckCircle, Shield, MessageCircle, Calendar, Star, Heart];

const renderAction = (href: string, label: string, className: string) => {
  const content = (
    <>
      {href.startsWith('tel:') ? <Phone size={18} /> : <ArrowLeft size={18} />}
      <span>{label}</span>
    </>
  );

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {content}
    </a>
  );
};

const PageConversionSection = ({ content, className }: PageConversionSectionProps) => {
  const { i18n } = useTranslation();
  const styles = toneStyles[content.tone];
  const labels = pickLocalized(i18n.language, {
    ar: {
      trust: 'بناء الثقة قبل التعاقد',
      steps: 'خطوات واضحة وسريعة',
    },
    en: {
      trust: 'Building trust before the agreement',
      steps: 'Clear and simple steps',
    },
  });

  return (
    <section className={cn('relative overflow-hidden py-16 sm:py-20', className)}>
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className={cn('absolute inset-0 bg-gradient-to-br', styles.glow)} />
        <div className="absolute left-1/2 top-14 h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mx-auto mb-10 max-w-4xl text-center sm:mb-12">
          <div className={cn('mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs sm:mb-5 sm:px-4 sm:py-2 sm:text-sm', styles.badge)}>
            <Sparkles size={16} />
            <span>{content.eyebrow}</span>
          </div>
          <h2 className="text-2xl font-bold text-white sm:text-4xl lg:text-5xl">{content.title}</h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-white/70 sm:mt-5 sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </AnimatedSection>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 sm:gap-5 md:grid-cols-3">
          {content.highlights.map((item, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];

            return (
              <AnimatedSection key={item.title} delay={index * 0.08}>
                <div className={cn('h-full rounded-[22px] border bg-white/[0.04] p-5 backdrop-blur-md transition-all sm:rounded-[28px] sm:p-6', styles.panel)}>
                  <div className={cn('mb-4 flex h-12 w-12 items-center justify-center rounded-xl sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl', styles.icon)}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65 sm:mt-3 sm:leading-7">{item.description}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <AnimatedSection animation="slideRight">
            <div className={cn('h-full rounded-[24px] border bg-white/[0.04] p-5 backdrop-blur-md sm:rounded-[32px] sm:p-8', styles.panel)}>
              <div className="mb-4 flex items-center gap-3">
                <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl', styles.icon)}>
                  <Shield size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/45 sm:text-sm">{labels.trust}</p>
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">{content.assuranceTitle}</h3>
                </div>
              </div>

              <p className="mb-5 text-sm leading-7 text-white/70 sm:mb-6 sm:text-base sm:leading-8">{content.summary}</p>

              <div className="grid gap-2.5 sm:gap-3">
                {content.assurances.map((item, index) => {
                  const Icon = assuranceIcons[index % assuranceIcons.length];

                  return (
                    <div key={item} className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/10 px-3 py-3 sm:rounded-2xl sm:px-4 sm:py-4">
                      <div className={cn('mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 sm:rounded-xl', styles.icon)}>
                        <Icon size={18} />
                      </div>
                      <p className="text-sm leading-6 text-white/70 sm:leading-7">{item}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="slideLeft" delay={0.15}>
            <div className={cn('h-full rounded-[24px] border bg-white/[0.04] p-5 backdrop-blur-md sm:rounded-[32px] sm:p-8', styles.panel)}>
              <div className="mb-5 sm:mb-6">
                <p className="text-xs text-white/45 sm:text-sm">{labels.steps}</p>
                <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{content.stepsTitle}</h3>
              </div>

              <div className="space-y-4 sm:space-y-5">
                {content.steps.map((step) => (
                  <div key={step.label} className={cn('rounded-xl border bg-black/10 p-4 sm:rounded-2xl sm:p-5', styles.stepBorder)}>
                    <div className="flex items-start gap-4">
                      <div className={cn('flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-sm font-bold sm:h-12 sm:w-12 sm:rounded-2xl', styles.stepDot)}>
                        {step.label}
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-white sm:text-lg">{step.title}</h4>
                        <p className="mt-1.5 text-sm leading-6 text-white/65 sm:mt-2 sm:leading-7">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.2}>
          <div className={cn('mt-6 rounded-[24px] border bg-white/[0.05] p-5 text-center backdrop-blur-md sm:mt-8 sm:rounded-[32px] sm:p-10', styles.panel)}>
            <h3 className="text-xl font-semibold text-white sm:text-3xl">{content.ctaTitle}</h3>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/70 sm:mt-4 sm:text-base sm:leading-8">{content.ctaDescription}</p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:gap-4 sm:flex-row">
              {renderAction(
                content.primaryAction.href,
                content.primaryAction.label,
                cn('inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-all sm:w-auto sm:min-w-[210px] sm:px-7 sm:py-4', styles.primaryButton)
              )}
              {content.secondaryAction &&
                renderAction(
                  content.secondaryAction.href,
                  content.secondaryAction.label,
                  cn('inline-flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3.5 font-semibold transition-all sm:w-auto sm:min-w-[210px] sm:px-7 sm:py-4', styles.secondaryButton)
                )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PageConversionSection;
