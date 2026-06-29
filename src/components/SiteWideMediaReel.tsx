import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Images, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from './AnimatedSection';
import AutoPlayVideoCard from './AutoPlayVideoCard';
import MediaRibbon from './MediaRibbon';
import { findMediaImage, findMediaVideo } from '../data/mediaLibrary';
import { pickLocalized } from '../lib/locale';
import {
  localizeMediaImage,
  localizeMediaVideo,
} from '../lib/mediaLocale';

const SiteWideMediaReel = () => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  const pagePresets = pickLocalized(i18n.language, {
    ar: [
      {
        match: (path: string) => path.startsWith('/women'),
        eyebrow: 'تجربة قسم السيدات',
        title: 'مساحة تتحرك بالنعومة والفخامة في كل لقطة',
        description:
          'اخترنا لقسم السيدات مجموعة صور وفيديوهات تبرز الإضاءة والديكور والحركة بطريقة أكثر أناقة وحيوية قبل الحجز.',
        cta: 'استكشف معرض الصور والفيديو',
        videoIds: ['bllt2330', 'einn9337'],
        imageIds: ['womens-hall', 'gaia3508', 'ggks5022', 'folk2327', 'gidw1192', 'gvej3192', 'avxl3528', 'awkl2127', 'axgl9159', 'bkqw3870', 'bpxx5841', 'btfb5976', 'bugg7847', 'cash9638', 'ckiz8973', 'cvib8430', 'dyiz0914', 'eomc5531', 'eouw4243', 'epal7152'],
      },
      {
        match: (path: string) => path.startsWith('/men'),
        eyebrow: 'تجربة قسم الرجال',
        title: 'هيبة استقبال بصري تعكس قوة المجلس',
        description:
          'هذه المجموعة تعكس رحابة المجلس، حضور الضيافة، وقوة الانطباع الأول داخل قسم الرجال.',
        cta: 'استكشف معرض الصور والفيديو',
        videoIds: ['bzgv4884', 'gmoe6714'],
        imageIds: ['mens-hall', 'gvqv8116', 'gxxn6429', 'hdqo6183', 'palace-exterior', 'hnmd4249', 'hvdm6338', 'ipmf9395', 'iseq3602', 'itxt9576', 'izak9803', 'jbco6370', 'jeyd6395', 'jfsp2882', 'jufu3012', 'jycv0834', 'kalb1219', 'kgaw9137', 'krgy2044'],
      },
      {
        match: (path: string) => path.startsWith('/services'),
        eyebrow: 'تجربة الخدمات',
        title: 'الخدمات هنا تظهر بصرياً قبل بدء المناسبة',
        description:
          'من الضيافة إلى الديكور، أضفنا شريطاً متحركاً يجعل جودة الخدمات نفسها جزءاً واضحاً من التجربة.',
        cta: 'استكشف معرض الصور والفيديو',
        videoIds: ['caxf7515', 'gnpp6177'],
        imageIds: ['palace-exterior', 'cvib8430', 'dyiz0914', 'eomc5531', 'eouw4243', 'epal7152', 'eptf4145', 'erkg1984', 'eugj1316', 'fajl4177', 'folk2327', 'gaia3508', 'ggks5022', 'gidw1192', 'gvej3192', 'gvqv8116', 'gxxn6429'],
      },
      {
        match: (path: string) => path.startsWith('/gallery'),
        eyebrow: 'المكتبة البصرية',
        title: 'وثيقة الجمال والتفاصيل',
        description:
          'استكشف زوايا القصر وتفاصيله المعمارية التي صُممت لتكون خلفية مثالية لأجمل لحظات حياتك.',
        cta: 'استكشف معرض الصور والفيديو',
        videoIds: ['gogp8967', 'egpm4889'],
        imageIds: ['palace-exterior', 'womens-hall', 'mens-hall', 'eptf4145', 'erkg1984', 'ksui0840', 'lcdm0378', 'lphe1917', 'mbpj2000', 'mcap8742', 'mcjx8800', 'mgdf8324', 'mgyl6358', 'neph3880', 'nmst7484', 'notl1939', 'nuss0115', 'oagl0945'],
      },
      {
        match: () => true,
        eyebrow: 'لحظات لا تُنسى',
        title: 'اكتشف فخامة قصر طيبة',
        description:
          'كل زاوية في قصر طيبة تنبض بالفخامة والأصالة لنصنع لك ولضيوفك ذكريات تدوم إلى الأبد.',
        cta: 'استكشف معرض الصور والفيديو',
        videoIds: ['auuc6098', 'ehuo1390'],
        imageIds: ['palace-exterior', 'womens-hall', 'mens-hall', 'gaia3508', 'ggks5022', 'oiad0020', 'pmjl6552', 'pqvm6909', 'qcyx7490', 'qiis4417', 'qpxm1360', 'rmtj5653', 'rzgx5974', 'sbnn6984', 'shaf3542', 'shls9530', 'soty4907', 'sowy8387', 'sqgh9259', 'srpj2089'],
      },
    ],
    en: [
      {
        match: (path: string) => path.startsWith('/women'),
        eyebrow: "Women's Hall",
        title: "Elegance in Every Detail",
        description:
          "Discover a refined space designed with soft lighting and luxurious decor to make your special night truly magical.",
        cta: 'Explore the media gallery',
        videoIds: ['bllt2330', 'einn9337'],
        imageIds: ['womens-hall', 'gaia3508', 'ggks5022', 'folk2327', 'gidw1192', 'gvej3192', 'avxl3528', 'awkl2127', 'axgl9159', 'bkqw3870', 'bpxx5841', 'btfb5976', 'bugg7847', 'cash9638', 'ckiz8973', 'cvib8430', 'dyiz0914', 'eomc5531', 'eouw4243', 'epal7152'],
      },
      {
        match: (path: string) => path.startsWith('/men'),
        eyebrow: "Men's Experience",
        title: "A stronger hosting impression for the men's section",
        description:
          "These visuals reflect spacious hosting, reception presence, and the strength of the first impression inside the men's area.",
        cta: 'Explore the media gallery',
        videoIds: ['bzgv4884', 'gmoe6714'],
        imageIds: ['mens-hall', 'gvqv8116', 'gxxn6429', 'hdqo6183', 'palace-exterior', 'hnmd4249', 'hvdm6338', 'ipmf9395', 'iseq3602', 'itxt9576', 'izak9803', 'jbco6370', 'jeyd6395', 'jfsp2882', 'jufu3012', 'jycv0834', 'kalb1219', 'kgaw9137', 'krgy2044'],
      },
      {
        match: (path: string) => path.startsWith('/services'),
        eyebrow: 'Service Experience',
        title: 'Excellence in Event Execution',
        description:
          'From grand hospitality to elegant decor, explore how our services elevate every aspect of your celebration.',
        cta: 'Explore the media gallery',
        videoIds: ['caxf7515', 'gnpp6177'],
        imageIds: ['hvdm6338', 'ipmf9395', 'iseq3602', 'itxt9576', 'palace-exterior', 'izak9803', 'eptf4145', 'erkg1984', 'eugj1316', 'fajl4177', 'folk2327', 'gaia3508', 'ggks5022', 'gidw1192', 'gvej3192', 'gvqv8116', 'gxxn6429'],
      },
      {
        match: (path: string) => path.startsWith('/gallery'),
        eyebrow: 'Visual Library',
        title: 'A continuous stream of stunning details',
        description:
          'Explore every corner of the palace through a curated cinematic ribbon that brings the venue to life.',
        cta: 'Explore the media gallery',
        videoIds: ['gogp8967', 'egpm4889'],
        imageIds: ['palace-exterior', 'womens-hall', 'mens-hall', 'eptf4145', 'erkg1984', 'ksui0840', 'lcdm0378', 'lphe1917', 'mbpj2000', 'mcap8742', 'mcjx8800', 'mgdf8324', 'mgyl6358', 'neph3880', 'nmst7484', 'notl1939', 'nuss0115', 'oagl0945'],
      },
      {
        match: () => true,
        eyebrow: 'Unforgettable Moments',
        title: 'Discover the Luxury of Qasr Tayiba',
        description:
          'Every angle of Qasr Tayiba pulses with luxury and authenticity, creating lifelong memories for you and your guests.',
        cta: 'Explore the media gallery',
        videoIds: ['auuc6098', 'ehuo1390'],
        imageIds: ['palace-exterior', 'womens-hall', 'mens-hall', 'gaia3508', 'ggks5022', 'oiad0020', 'pmjl6552', 'pqvm6909', 'qcyx7490', 'qiis4417', 'qpxm1360', 'rmtj5653', 'rzgx5974', 'sbnn6984', 'shaf3542', 'shls9530', 'soty4907', 'sowy8387', 'sqgh9259', 'srpj2089'],
      },
    ],
  });

  const labels = pickLocalized(i18n.language, {
    ar: {
      stats: 'إحصائيات الميديا',
      strip: 'شريط الصور المتحرك',
    },
    en: {
      stats: 'Media Stats',
      strip: 'Moving Image Strip',
    },
  });

  const preset = pagePresets.find((item) => item.match(pathname)) ?? pagePresets[pagePresets.length - 1];
  const videos = preset.videoIds
    .map((id) => findMediaVideo(id))
    .filter((video): video is NonNullable<typeof video> => Boolean(video))
    .map((video) => localizeMediaVideo(video, i18n.language));
  const images = preset.imageIds
    .map((id) => findMediaImage(id))
    .filter((image): image is NonNullable<typeof image> => Boolean(image))
    .map((image) => localizeMediaImage(image, i18n.language));

  const firstRow = images.filter((_, index) => index % 2 === 0);
  const secondRow = images.filter((_, index) => index % 2 === 1);

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#070707] py-12 sm:py-16 lg:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_24%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3.5 py-1.5 text-xs text-yellow-300 sm:mb-4 sm:px-4 sm:py-2 sm:text-sm">
            <Sparkles size={16} />
            <span>{preset.eyebrow}</span>
          </div>
          <h2 className="text-2xl font-bold text-white sm:text-4xl">{preset.title}</h2>
          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{preset.description}</p>
        </AnimatedSection>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <AnimatedSection animation="slideRight">
            {videos[0] && <AutoPlayVideoCard video={videos[0]} className="min-h-[220px] sm:min-h-[320px] lg:min-h-[400px]" />}
          </AnimatedSection>

          <div className="grid gap-4 sm:gap-6">
            <AnimatedSection animation="slideLeft" delay={0.08}>
              {videos[1] && <AutoPlayVideoCard video={videos[1]} className="min-h-[140px] sm:min-h-[180px]" />}
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:rounded-[28px] sm:p-6">


                <Link
                  to="/gallery"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/50 px-4.5 py-2.5 text-sm font-semibold text-yellow-300 transition-all hover:bg-yellow-400 hover:text-[#121212] sm:mt-6 sm:px-5 sm:py-3"
                >
                  {preset.cta}
                  <ArrowLeft size={16} />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>

        <AnimatedSection delay={0.12} className="mt-8">
          <div className="mb-4 flex items-center gap-2 text-white/55">
            <Images size={16} />
            <span className="text-xs uppercase tracking-[0.24em] sm:text-sm sm:tracking-[0.28em]">{labels.strip}</span>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <MediaRibbon items={firstRow.length > 0 ? firstRow : images} />
            {secondRow.length > 0 && (
              <div className="hidden sm:block">
                <MediaRibbon items={secondRow} reverse />
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SiteWideMediaReel;
