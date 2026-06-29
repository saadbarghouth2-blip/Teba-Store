import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  BookImage,
  Clapperboard,
  Gem,
  Layers3,
  Sparkles,
  UtensilsCrossed,
  WandSparkles,
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import AutoPlayVideoCard from './AutoPlayVideoCard';
import InteractiveCard from './InteractiveCard';
import MediaRibbon from './MediaRibbon';
import { mediaImages, mediaVideos } from '../data/mediaLibrary';
import { pickLocalized } from '../lib/locale';
import { localizeMediaImages, localizeMediaVideos } from '../lib/mediaLocale';
import { cn } from '../lib/utils';

interface VenueExperienceHubProps {
  className?: string;
}

const VenueExperienceHub = ({ className }: VenueExperienceHubProps) => {
  const { i18n } = useTranslation();
  const localizedImages = localizeMediaImages(mediaImages, i18n.language);
  const localizedVideos = localizeMediaVideos(mediaVideos, i18n.language);
  const archiveRibbonRows = [
    localizedImages.slice(8, 24),
    localizedImages.slice(24, 40),
    localizedImages.slice(40, 56),
  ].filter((row) => row.length > 0);
  const archiveVideos = localizedVideos.slice(4, 10);

  const content = pickLocalized(i18n.language, {
    ar: {
      badge: 'قصة موسعة عن المكان',
      title: 'الموقع الآن يحمل تجربة أغنى بالمعلومات والمشاهد',
      description:
        'وسعنا هذا الجزء ليعرض القاعات والواجهة والضيافة ومشاهد التجهيز والفيديوهات الأصلية داخل تجربة أكثر ثراءً بالمحتوى والحركة.',
      subDescription:
        'كل مجموعة مرئية هنا تؤدي وظيفة مختلفة: بعض اللقطات تشرح المشهد العام، وبعضها يدخل في التفاصيل الدقيقة، بينما تضيف الفيديوهات الإحساس بالحركة والحضور الواقعي.',
      chapterLabel: 'فصل بصري',
      moments: [
        {
          eyebrow: 'بوابة المشهد',
          title: 'الدخول إلى القصر صار رحلة بصرية تبدأ من أول إطار',
          body: 'رتبنا صور الواجهة والوصول والاستقبال بحيث يشعر الزائر بحجم المكان وطبيعة التجربة قبل الزيارة الميدانية.',
          bullets: ['لقطات تشرح الانطباع الأول عند الوصول.', 'مشاهد خارجية تعكس حضور المكان.', 'توزيع بصري أوضح لحركة الاستقبال.'],
          image: localizedImages[18],
          video: localizedVideos[6],
        },
        {
          eyebrow: 'التحضير الداخلي',
          title: 'كل زاوية أصبحت تحمل تفاصيل أكثر عن الإضاءة والديكور والتنظيم',
          body: 'مزجنا بين الصور الواسعة واللقطات القريبة ومقاطع الفيديو حتى يظهر عمق الإضاءة، مناطق الجلوس، والمشهد النهائي بصورة أوضح.',
          bullets: ['صور للمشهد الكامل والتفاصيل الدقيقة.', 'محتوى يبرز تجهيز القاعات قبل الحدث وأثناءه.', 'ثقة أكبر في جودة التنفيذ المعروضة.'],
          image: localizedImages[39],
          video: localizedVideos[12],
        },
        {
          eyebrow: 'الضيافة والخدمة',
          title: 'قسم الضيافة الآن حاضر بصرياً ونصياً داخل التجربة كاملة',
          body: 'وسعنا المحتوى الخاص بالبوفيه والتقديم والحلويات ومسارات الخدمة حتى يصبح من السهل على العميل تخيل يوم المناسبة بالكامل.',
          bullets: ['صور كثيرة للتقديم والضيافة.', 'مقاطع فيديو تعطي إحساساً حياً بالخدمة.', 'لغة وصفية أوضح تساعد على التخيل السريع.'],
          image: localizedImages[63],
          video: localizedVideos[18],
        },
      ],
      cards: [
        { icon: Layers3, value: `${mediaImages.length} صورة`, title: 'أرشيف صور كامل', description: 'كل الصور الموجودة داخل المشروع أصبحت جزءاً من التجربة ويمكن عرضها بأكثر من شكل.' },
        { icon: Clapperboard, value: `${mediaVideos.length} فيديو`, title: 'حضور سينمائي متحرك', description: 'الفيديوهات أصبحت حاضرة في أكثر من جزء داخل الصفحة وتجربة التصفح.' },
        { icon: BookImage, value: 'سرد بصري', title: 'محتوى يشرح المكان', description: 'أضفنا نصوصاً أطول وتوزيعاً بصرياً أوضح حتى يقرأ الزائر المكان بشكل أفضل.' },
        { icon: WandSparkles, value: 'حركة مستمرة', title: 'أنيميشن وانسيابية', description: 'الصور والفيديوهات تتحرك داخل بطاقات وصفوف وعروض مختلفة تعطي الموقع طابعاً حياً.' },
      ],
      ribbonTitle: 'أرشيف بصري متحرك',
      ribbonDescription: 'أضفنا صفوفاً متحركة من المكتبة الكاملة حتى تستمر لقطات المكان في الظهور أثناء التمرير.',
      wallBadge: 'جدار الفيديوهات',
      wallTitle: 'مجموعة أوسع من الفيديوهات الأصلية داخل الصفحة الرئيسية',
      wallDescription: 'اخترنا مجموعة أكبر من المقاطع الأصلية لتظهر داخل الصفحة الرئيسية نفسها وتضيف حركة مستمرة إلى التجربة.',
      finalTitle: 'الأرشيف الكامل ما زال متاحاً في صفحة المعرض',
      finalDescription: 'الصفحة الرئيسية أصبحت أغنى بكثير، لكن المعرض ما زال هو المكان الذي يجمع كل الصور والفيديوهات في أوضاع عرض مختلفة.',
      finalButton: 'افتح المعرض الكامل',
    },
    en: {
      badge: 'Expanded Venue Story',
      title: 'The website now carries a richer visual and informational story',
      description:
        'We expanded this section to present the halls, facade, hospitality, setup scenes, and original videos through a fuller, more immersive experience.',
      subDescription:
        'Each media group serves a different purpose: some scenes explain the overall atmosphere, some focus on detail, and the videos add movement and realism.',
      chapterLabel: 'Visual Chapter',
      moments: [
        {
          eyebrow: 'Arrival Experience',
          title: 'Entering the venue now feels like the start of the story',
          body: 'We arranged facade, access, and reception visuals so visitors can understand the venue scale and arrival mood before a physical visit.',
          bullets: ['Scenes that highlight the first impression upon arrival.', 'Exterior visuals that reflect the presence of the venue.', 'A clearer visual flow for arrival and reception movement.'],
          image: localizedImages[18],
          video: localizedVideos[6],
        },
        {
          eyebrow: 'Interior Preparation',
          title: 'Every angle now reveals more about lighting, decor, and setup',
          body: 'We combined wide visuals, close-up details, and video clips so visitors can better read the seating areas, lighting depth, and final event mood.',
          bullets: ['A mix of full-scene and detail-oriented visuals.', 'Content that shows the halls before and during the event.', 'A stronger sense of execution quality through visuals.'],
          image: localizedImages[39],
          video: localizedVideos[12],
        },
        {
          eyebrow: 'Hospitality Flow',
          title: 'Hospitality is now easier to understand within the full experience',
          body: 'We expanded buffet, presentation, dessert, and service visuals so clients can imagine the event day more clearly.',
          bullets: ['More media dedicated to food presentation and service.', 'Video clips that make hospitality feel alive.', 'Sharper descriptive language that helps visitors picture the day quickly.'],
          image: localizedImages[63],
          video: localizedVideos[18],
        },
      ],
      cards: [
        { icon: Layers3, value: `${mediaImages.length} images`, title: 'Full image archive', description: 'The image library now feeds multiple visual formats across the site.' },
        { icon: Clapperboard, value: `${mediaVideos.length} videos`, title: 'Cinematic motion', description: 'Video now supports several browsing moments across the experience.' },
        { icon: BookImage, value: 'Visual storytelling', title: 'Content that explains the venue', description: 'We added longer copy and a clearer visual structure to help visitors understand the space.' },
        { icon: WandSparkles, value: 'Continuous motion', title: 'Animation and flow', description: 'Images and videos now move through cards, ribbons, and sections to keep the experience alive.' },
      ],
      ribbonTitle: 'Moving Media Archive',
      ribbonDescription: 'We added moving rows from the full library so the venue keeps revealing itself while visitors scroll.',
      wallBadge: 'Archive Video Wall',
      wallTitle: 'A broader wall of original project videos',
      wallDescription: 'We selected a wider set of original clips to appear on the homepage and give the experience a stronger sense of motion.',
      finalTitle: 'The full archive is still available on the gallery page',
      finalDescription: 'The homepage is now much richer, while the gallery remains the place that brings all images and videos together in more viewing modes.',
      finalButton: 'Open the Full Gallery',
    },
  });

  return (
    <section className={cn('relative overflow-hidden py-16 sm:py-24', className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_24%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-4xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3.5 py-1.5 text-xs text-yellow-300 sm:mb-4 sm:px-4 sm:py-2 sm:text-sm">
            <Sparkles size={16} />
            <span>{content.badge}</span>
          </div>
          <h2 className="text-2xl font-bold text-white sm:text-4xl lg:text-5xl">{content.title}</h2>
          <p className="mt-4 text-sm leading-7 text-white/70 sm:mt-5 sm:text-lg sm:leading-8">{content.description}</p>
          <p className="mt-3 text-sm leading-6 text-white/55 sm:mt-4 sm:text-base sm:leading-7">{content.subDescription}</p>
        </AnimatedSection>

        <div className="mt-10 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-2 xl:grid-cols-4">
          {content.cards.map((card, index) => (
            <AnimatedSection key={card.title} delay={index * 0.06}>
              <div className="h-full rounded-[22px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:rounded-[28px] sm:p-6">
                <div className="mb-4 flex items-center justify-between sm:mb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-300 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <card.icon size={24} />
                  </div>
                  <span className="text-xs font-semibold text-yellow-300 sm:text-sm">{card.value}</span>
                </div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65 sm:mt-3 sm:leading-7">{card.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-12 space-y-5 sm:mt-16 sm:space-y-8">
          {content.moments.map((moment, index) => (
            <AnimatedSection key={moment.title} delay={index * 0.05} className={cn(index === 2 && 'hidden lg:block')}>
              <div className="grid items-center gap-4 rounded-[24px] border border-white/10 bg-black/20 p-4 backdrop-blur-md sm:gap-6 sm:rounded-[32px] sm:p-6 lg:grid-cols-2 lg:p-8">
                <div className={cn(index % 2 === 1 && 'lg:order-2')}>
                  <p className="text-xs uppercase tracking-[0.28em] text-yellow-300 sm:text-sm sm:tracking-[0.32em]">{moment.eyebrow}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white sm:mt-4 sm:text-3xl">{moment.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/70 sm:mt-4 sm:text-base sm:leading-8">{moment.body}</p>
                  <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                    {moment.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 sm:rounded-2xl sm:px-4">
                        <Gem size={18} className="mt-1 shrink-0 text-yellow-300" />
                        <p className="text-sm leading-6 text-white/70 sm:leading-7">{bullet}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={cn('grid gap-4', index % 2 === 1 && 'lg:order-1')}>
                  {moment.video && <AutoPlayVideoCard video={moment.video} className="min-h-[220px] sm:min-h-[260px]" />}
                  {moment.image && (
                    <InteractiveCard className="group overflow-hidden rounded-[22px] border border-white/10 bg-white/5 sm:rounded-[28px]" glowColor="rgba(212, 175, 55, 0.18)">
                      <div className="media-sheen absolute inset-0 z-10" />
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] sm:rounded-[28px]">
                        <img src={moment.image.src} alt={moment.image.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/15 to-transparent" />
                        <div className={cn('absolute inset-0 bg-gradient-to-br opacity-80 transition-opacity duration-500 group-hover:opacity-95', moment.image.accent)} />
                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                          <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 sm:text-[11px] sm:tracking-[0.3em]">{content.chapterLabel}</p>
                          <h4 className="mt-1.5 text-base font-semibold text-white sm:mt-2 sm:text-lg">{moment.image.title}</h4>
                          <p className="mt-1.5 hidden text-sm leading-6 text-white/70 sm:mt-2 sm:block">{moment.image.subtitle}</p>
                        </div>
                      </div>
                    </InteractiveCard>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.1} className="mt-14 sm:mt-20">
          <div className="mb-4 flex items-center gap-3 text-yellow-300 sm:mb-5">
            <UtensilsCrossed size={18} />
            <span className="text-xs uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.32em]">{content.ribbonTitle}</span>
          </div>
          <p className="max-w-3xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{content.ribbonDescription}</p>
          <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            {archiveRibbonRows.map((row, index) => (
              <div key={index} className={cn(index === 2 && 'hidden lg:block')}>
                <MediaRibbon items={row} reverse={index % 2 === 1} />
              </div>
            ))}
          </div>
        </AnimatedSection>

        <div className="mt-12 sm:mt-16">
          <AnimatedSection className="mb-8 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/75 sm:mb-4 sm:px-4 sm:py-2 sm:text-sm">
              <Clapperboard size={16} />
              <span>{content.wallBadge}</span>
            </div>
            <h3 className="text-xl font-semibold text-white sm:text-3xl">{content.wallTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-white/65 sm:mt-4 sm:text-base sm:leading-8">{content.wallDescription}</p>
          </AnimatedSection>

          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {archiveVideos.map((video, index) => (
              <AnimatedSection key={video.id} delay={index * 0.06} className={cn(index > 2 && 'hidden lg:block')}>
                <AutoPlayVideoCard video={video} className="min-h-[220px] sm:min-h-[260px]" />
              </AnimatedSection>
            ))}
          </div>
        </div>

        <AnimatedSection delay={0.15} className="mt-10 text-center sm:mt-14">
          <div className="mx-auto max-w-3xl rounded-[24px] border border-yellow-400/20 bg-yellow-400/5 px-5 py-6 sm:rounded-[30px] sm:px-6 sm:py-8">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">{content.finalTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-white/65 sm:mt-4 sm:text-base sm:leading-8">{content.finalDescription}</p>
            <Link
              to="/gallery"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/50 px-5 py-2.5 text-sm font-semibold text-yellow-300 transition-all hover:bg-yellow-400 hover:text-[#121212] sm:mt-6 sm:px-6 sm:py-3"
            >
              {content.finalButton}
              <ArrowLeft size={16} />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default VenueExperienceHub;
