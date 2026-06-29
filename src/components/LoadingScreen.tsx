import { useEffect, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { pickLocalized } from '../lib/locale';
import { cn } from '../lib/utils';
import { isConstrainedDevice } from '../lib/performance';
import ParticleBackground from './ParticleBackground';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const { t, i18n } = useTranslation();
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const reducedLoad = isConstrainedDevice();

  const copy = pickLocalized(i18n.language, {
    ar: {
      eyebrow: 'استقبال قصر طيبة',
      subtitle: 'في قصر طيبة، نصنع من لحظاتكم ذكريات خُلدت بالذهب... نُجهز لك الآن تجربة دخول استثنائية وعالماً من الفخامة ينبض بالرقي.',
      status: 'جار تجهيز التجربة',
      steps: ['تهيئة أجواء الفخامة', 'تنسيق تفاصيل ليلتكم', 'دعوة لاستكشاف عالمنا'],
    },
    en: {
      eyebrow: 'Qasr Tayiba Welcome',
      subtitle: 'At Qasr Tayiba, we turn moments into golden memories. Preparing an exceptional arrival and a world of refined luxury just for you.',
      status: 'Preparing the experience',
      steps: ['Setting the luxurious mood', 'Orchestrating the details', 'Inviting you to our world'],
    },
  });

  useEffect(() => {
    const duration = 3000; // 3 seconds
    const updateInterval = 50; // 50ms
    const totalSteps = duration / updateInterval;
    const increment = 100 / totalSteps;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;

        if (next >= 100) {
          clearInterval(interval);
          setIsFadingOut(true);
          window.setTimeout(onComplete, 800);
          return 100;
        }

        return next;
      });
    }, updateInterval);

    return () => clearInterval(interval);
  }, [onComplete]);

  const activeStep = progress >= 100 ? copy.steps.length - 1 : Math.min(copy.steps.length - 1, Math.floor(progress / 34));

  return (
    <div className={cn("loading-screen fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] overflow-hidden transition-opacity duration-700", isFadingOut ? "opacity-0" : "opacity-100")}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_60%)]" />
      {!reducedLoad && (
        <div className="absolute inset-0 z-0">
          <ParticleBackground count={100} />
        </div>
      )}

      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px] animate-pulse" />
      <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-yellow-600/10 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 w-full max-w-[460px] px-3 animate-in fade-in zoom-in duration-1000 sm:max-w-[580px] sm:px-4">
        <div className="relative max-h-[92vh] overflow-y-auto rounded-[30px] border border-yellow-400/20 bg-black/50 px-4 py-6 shadow-[0_0_80px_rgba(212,175,55,0.15)] backdrop-blur-3xl sm:max-h-none sm:overflow-visible sm:rounded-[40px] sm:px-10 sm:py-12">
          
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />
          
          <div className="mb-6 flex justify-center sm:mb-10">
            <div className="inline-flex animate-bounce-slow items-center gap-1.5 rounded-full border border-yellow-400/30 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 px-3 py-2 text-[10px] font-semibold text-yellow-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm">
              <Sparkles size={14} className="animate-pulse-gold text-yellow-400 sm:h-4 sm:w-4" />
              <span className="tracking-[0.18em] uppercase sm:tracking-widest">{copy.eyebrow}</span>
            </div>
          </div>

          <div className="relative mx-auto h-28 w-28 sm:h-48 sm:w-48">
            <div className="absolute inset-0 animate-spin-slow rounded-full border-t-[3px] border-r-[3px] border-yellow-500/80 blur-[2px]" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-[4px] animate-spin-reverse rounded-full border-b-[2px] border-l-[2px] border-yellow-300/40" style={{ animationDuration: '4s' }} />
            
            <div
              className="absolute inset-[8px] rounded-full transition-all duration-300 sm:inset-[10px]"
              style={{
                background: `conic-gradient(#facc15 ${progress * 3.6}deg, rgba(250,204,21,0.05) 0deg)`,
                boxShadow: progress > 10 ? '0 0 40px rgba(250,204,21,0.25)' : 'none'
              }}
            />
            <div className="absolute inset-[11px] rounded-full bg-[#080808] sm:inset-[14px]" />
            <div className="absolute inset-[16px] rounded-full border border-yellow-500/30 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_60%),linear-gradient(180deg,rgba(20,20,20,0.95),rgba(5,5,5,0.98))] sm:inset-[20px]" />
            
            <div className="absolute inset-[24px] flex items-center justify-center rounded-full border border-white/5 bg-[#0a0a0a] shadow-[inset_0_0_40px_rgba(212,175,55,0.15)] sm:inset-[30px]">
              <img
                src="/images/taibah-logo-mark.png"
                alt={t('hero.title')}
                className={cn("h-11 w-11 object-contain transition-all duration-1000 sm:h-16 sm:w-16", progress === 100 ? "scale-110 opacity-100 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]" : "scale-95 opacity-80 animate-pulse")}
              />
            </div>
          </div>

          <h1 className="mt-6 bg-gradient-to-b from-yellow-100 via-yellow-400 to-yellow-600 bg-clip-text text-center text-3xl font-extrabold tracking-tight text-transparent drop-shadow-xl sm:mt-10 sm:text-5xl">{t('hero.title')}</h1>
          <p className="mx-auto mt-3 max-w-[300px] text-center text-xs leading-6 text-white/70 sm:mt-5 sm:max-w-[360px] sm:text-base sm:leading-relaxed">
            {copy.subtitle}
          </p>

          <div className="mt-8 sm:mt-12">
            <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-white/50 sm:mb-4 sm:text-sm sm:tracking-[0.2em]">
              <span>{copy.status}</span>
              <span className="font-mono text-sm text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)] sm:text-base">{Math.floor(progress)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full border border-white/5 bg-black/50 p-[1px] shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] sm:h-2.5">
              <div
                className="relative h-full rounded-full bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-200 transition-[width] duration-300 ease-out"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/40 animate-pulse" />
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-5">
            {copy.steps.map((step, index) => {
              const isDone = index < activeStep || progress === 100;
              const isCurrent = index === activeStep && progress < 100;

              return (
                <div
                  key={step}
                  className={cn(
                    'group relative overflow-hidden rounded-[18px] border px-2 py-3.5 text-center transition-all duration-500 sm:rounded-[24px] sm:py-5',
                    isDone
                      ? 'border-yellow-400/50 bg-gradient-to-b from-yellow-500/20 to-yellow-600/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                      : isCurrent
                        ? 'border-white/30 bg-white/10 scale-105 shadow-[0_0_15px_rgba(255,255,255,0.05)]'
                        : 'border-white/5 bg-black/40 opacity-50'
                  )}
                >
                  {isDone && <div className="absolute inset-0 bg-yellow-400/5 animate-pulse" />}
                  <div
                    className={cn(
                      'relative z-10 mb-2.5 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 sm:mb-4 sm:h-10 sm:w-10',
                      isDone
                        ? 'border-yellow-400 bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.6)]'
                        : isCurrent
                          ? 'border-yellow-300/50 bg-yellow-400/20 text-yellow-300 animate-pulse'
                          : 'border-white/10 bg-white/5 text-white/30'
                    )}
                  >
                    {isDone ? <Check size={16} strokeWidth={3} className="sm:h-5 sm:w-5" /> : <span className="text-xs font-bold sm:text-sm">{index + 1}</span>}
                  </div>
                  <div className={cn("relative z-10 text-[11px] leading-5 font-semibold transition-colors duration-300 sm:text-sm", isDone ? "text-yellow-100" : isCurrent ? "text-white" : "text-white/40")}>{step}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
