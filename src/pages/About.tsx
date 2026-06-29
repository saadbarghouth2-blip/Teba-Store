import { useTranslation } from 'react-i18next';
import {
  Target,
  Eye,
  Heart,
  Award,
  CheckCircle,
  Star,
  Sparkles,
  TrendingUp,
  Gem,
  Crown,
  Shield,
  Zap,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoBackground from '../components/VideoBackground';
import AnimatedSection from '../components/AnimatedSection';
import CountUp from '../components/CountUp';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { i18n } = useTranslation();
  const aboutHeroVideo = { src: '/images/CMEQ2513.MP4', posterSrc: '' };

  const content = pickLocalized(i18n.language, {
    ar: {
      heroBadge: 'من نحن',
      heroTitle: 'عن قصر طيبة',
      heroDescription: 'قصة المكان، الفريق، والقيم التي جعلت من قصر طيبة اسماً مميزاً في عالم الاحتفالات والمناسبات الفاخرة.',
      storyBadge: 'قصتنا',
      storyTitle: 'بداية رحلة التميز',
      storyParagraphs: [
        'تأسس قصر طيبة بهدف تقديم تجربة احتفالية تجمع بين الفخامة، التنظيم، وحسن الاستقبال داخل مساحة مصممة بعناية لتليق بالمناسبات الخاصة والعائلية.',
        'ومنذ انطلاقه، أصبح المكان وجهة مفضلة للعائلات التي تبحث عن مستوى أعلى من الجودة في الخدمة، الديكور، الضيافة، وتجربة الضيوف من أول لحظة حتى نهاية المناسبة.',
      ],
      storyStats: [
        { number: 500, suffix: '+', label: 'مناسبة ناجحة' },
        { number: 50000, suffix: '+', label: 'ضيف سعيد' },
        { number: 98, suffix: '%', label: 'نسبة الرضا' },
        { number: 15, suffix: '+', label: 'محطة نجاح' },
      ],
      visionTitle: 'رؤيتنا',
      visionDescription:
        'أن نكون من أبرز الوجهات الراقية للمناسبات في جدة من خلال تجربة تجمع بين جودة التنفيذ، حسن الضيافة، والاهتمام الحقيقي بتفاصيل المناسبة.',
      missionTitle: 'مهمتنا',
      missionDescription:
        'تقديم تجربة احتفالية منظمة وراقية تجعل العميل يشعر بالثقة والراحة منذ أول تواصل وحتى لحظة استقبال الضيوف داخل المكان.',
      valuesTitle: 'قيمنا',
      valuesSubtitle: 'المبادئ التي نبني عليها طريقة العمل والتعامل مع كل مناسبة.',
      values: [
        { icon: Award, title: 'الجودة في كل التفاصيل', desc: 'نهتم بالتفاصيل الصغيرة لأنها تصنع الانطباع الأكبر عند العميل والضيوف.' },
        { icon: Star, title: 'التميّز في الخدمة', desc: 'نسعى لأن يكون مستوى الخدمة راقياً ومنظماً في كل نقطة من الرحلة.' },
        { icon: Heart, title: 'الثقة والمصداقية', desc: 'نبني علاقتنا مع العملاء على الوضوح والالتزام وحسن التواصل.' },
        { icon: Zap, title: 'التطوير المستمر', desc: 'نراجع التجربة باستمرار ونطوّرها لتبقى أكثر جودة وحداثة.' },
      ],
      journeyTitle: 'رحلتنا',
      journeySubtitle: 'محطات مهمة شكّلت هوية قصر طيبة ورسخت حضوره.',
      milestones: [
        { year: '2020', title: 'التأسيس', desc: 'بداية قصر طيبة برؤية واضحة لتقديم تجربة مميزة للمناسبات الفاخرة.' },
        { year: '2021', title: 'أول 100 مناسبة', desc: 'الوصول إلى أول 100 مناسبة ناجحة مع رضا مرتفع من العملاء.' },
        { year: '2022', title: 'توسيع التجربة', desc: 'تعزيز الخدمات والاهتمام أكثر بالتفاصيل البصرية والتنظيمية.' },
        { year: '2023', title: 'نمو السمعة', desc: 'ازدياد حضور المكان وترشيحه من قبل العملاء بشكل متكرر.' },
        { year: '2024', title: '500 مناسبة', desc: 'تجاوز 500 مناسبة ناجحة مع قاعدة أكبر من العملاء الموصين بالمكان.' },
      ],
      teamTitle: 'فريقنا',
      teamSubtitle: 'فريق متخصص يعمل بشغف ليحافظ على مستوى التجربة من أول تواصل حتى نهاية المناسبة.',
      team: [
        { name: 'إدارة التشغيل', role: 'تنسيق التنفيذ', bio: 'مسؤولة عن ضبط الجاهزية اليومية وتنسيق تفاصيل المناسبة على أرض الواقع.' },
        { name: 'فريق الضيافة', role: 'استقبال وخدمة', bio: 'يركز على راحة الضيوف وجودة الخدمة وسلاسة تجربة الاستقبال.' },
        { name: 'فريق التجهيز', role: 'ديكور وتنظيم', bio: 'يتابع إعداد القاعات والمشهد البصري بما يناسب هوية كل مناسبة.' },
        { name: 'فريق المتابعة', role: 'خدمة العملاء', bio: 'يرافق العميل في الاستفسارات والتنسيق والحجز بخطوات واضحة وسريعة.' },
      ],
      certificationsTitle: 'عوامل الثقة',
      certifications: [
        'التزام واضح بجودة الخدمة والتنفيذ',
        'تنسيق احترافي للمناسبة قبل يوم الحدث',
        'فريق متابعة سريع وسلس في التواصل',
        'تجربة ضيافة منظمة تليق بالمناسبات الخاصة',
      ],
      whyTitle: 'لماذا يثق العملاء بقصر طيبة؟',
      reasons: [
        'موقع مميز على طريق الحرمين يسهل الوصول إليه.',
        'مساحات مجهزة تستوعب المناسبات الخاصة والعائلية براحة.',
        'خدمات ضيافة وتنظيم تساعد على بناء تجربة متكاملة.',
        'ديكور ومشهد بصري يرفع قيمة المناسبة من أول انطباع.',
        'فريق عمل يعرف كيف ينسق التفاصيل بدون إرباك العميل.',
        'مرونة في تخصيص التجربة حسب طبيعة المناسبة.',
        'وضوح في الخطوات والتواصل قبل الحجز وأثناءه.',
        'حرص حقيقي على أن تخرج المناسبة بصورة راقية ومريحة.',
      ],
      conversion: pageConversionThemes.about,
    },
    en: {
      heroBadge: 'About Us',
      heroTitle: 'Inside Qasr Tayiba',
      heroDescription: 'The story, team, and values behind a venue built to deliver refined celebrations with stronger organization and hospitality.',
      storyBadge: 'Our Story',
      storyTitle: 'Where the journey of excellence began',
      storyParagraphs: [
        'Qasr Tayiba was created to offer a celebration experience that balances luxury, organization, and welcoming hospitality inside a venue designed with care.',
        'Over time, it became a preferred destination for families looking for stronger service quality, polished decor, thoughtful hospitality, and a smoother guest experience from start to finish.',
      ],
      storyStats: [
        { number: 500, suffix: '+', label: 'Successful Events' },
        { number: 50000, suffix: '+', label: 'Happy Guests' },
        { number: 98, suffix: '%', label: 'Satisfaction Rate' },
        { number: 15, suffix: '+', label: 'Growth Milestones' },
      ],
      visionTitle: 'Our Vision',
      visionDescription:
        "To be one of Jeddah's most trusted high-end celebration venues by combining polished execution, refined hospitality, and consistent attention to detail.",
      missionTitle: 'Our Mission',
      missionDescription:
        'To deliver an organized and elevated event experience that helps clients feel confident and comfortable from the first inquiry to the moment guests arrive.',
      valuesTitle: 'Our Values',
      valuesSubtitle: 'The principles that shape how we work, communicate, and deliver every event.',
      values: [
        { icon: Award, title: 'Quality in the details', desc: 'We pay attention to the smaller elements because they shape the strongest overall impression.' },
        { icon: Star, title: 'Service excellence', desc: 'We aim for a service level that feels polished, organized, and consistently refined.' },
        { icon: Heart, title: 'Trust and clarity', desc: 'We build client relationships around transparency, reliability, and respectful communication.' },
        { icon: Zap, title: 'Continuous improvement', desc: 'We keep reviewing and evolving the experience so it stays sharp, relevant, and memorable.' },
      ],
      journeyTitle: 'Our Journey',
      journeySubtitle: 'Key milestones that helped shape the identity and reputation of Qasr Tayiba.',
      milestones: [
        { year: '2020', title: 'Launch', desc: 'Qasr Tayiba began with a clear vision to deliver a more refined celebration experience.' },
        { year: '2021', title: 'First 100 events', desc: 'The venue reached its first 100 successful events with strong client satisfaction.' },
        { year: '2022', title: 'Experience expansion', desc: 'Services, visual details, and operational coordination were strengthened further.' },
        { year: '2023', title: 'Growing reputation', desc: 'More clients began recommending the venue based on their own event experiences.' },
        { year: '2024', title: '500 events', desc: 'The venue passed 500 successful celebrations with a stronger referral-driven presence.' },
      ],
      teamTitle: 'Our Team',
      teamSubtitle: 'A specialized team works behind the scenes to protect the quality of the experience from inquiry to event day.',
      team: [
        { name: 'Operations Team', role: 'Execution Coordination', bio: 'Keeps the venue ready and aligns the moving parts of each event on the ground.' },
        { name: 'Hospitality Team', role: 'Reception and Service', bio: 'Focuses on guest comfort, service quality, and a smooth reception experience.' },
        { name: 'Setup Team', role: 'Decor and Preparation', bio: 'Prepares the halls and visual atmosphere to match the tone of each occasion.' },
        { name: 'Client Support Team', role: 'Booking Follow-up', bio: 'Guides clients through inquiries, coordination, and booking with clear steps.' },
      ],
      certificationsTitle: 'Why clients trust us',
      certifications: [
        'A clear commitment to service quality and disciplined execution.',
        'Professional event coordination before the celebration day.',
        'Fast and organized communication throughout the booking journey.',
        'A hospitality experience designed to match private and family occasions.',
      ],
      whyTitle: 'Why do clients trust Qasr Tayiba?',
      reasons: [
        'A prime location on Haramain Road with easy access for guests.',
        'Prepared spaces that support private and family celebrations comfortably.',
        'Hospitality and coordination services that help create a complete event experience.',
        'A visual atmosphere that raises the value of the occasion from the first impression.',
        'A team that knows how to manage details without creating pressure for the client.',
        'Flexibility in shaping the experience around the event type and priorities.',
        'Clear communication before booking and throughout preparation.',
        'A strong focus on helping the event feel refined, smooth, and memorable.',
      ],
      conversion: {
        tone: 'emerald',
        eyebrow: 'Trust That Supports the Decision',
        title: 'Our story reflects a working style that helps clients feel more confident about booking',
        description:
          'When clients understand the venue background, team mindset, and service values, the decision becomes rooted in trust, not only in visuals.',
        assuranceTitle: 'How does reputation become practical confidence?',
        summary:
          'We focus on credibility, clarity, and execution quality because clients need a venue that feels experienced, respectful, and dependable.',
        stepsTitle: 'How do we serve clients through trust?',
        ctaTitle: 'Choose a venue that knows how to protect the value of your occasion',
        ctaDescription:
          'If you are looking for a place that combines luxury, organization, and credibility, our team is ready to walk you through the next step clearly.',
        highlights: [
          { title: 'A team that understands occasion value', description: 'We treat each event as a meaningful experience, not just a routine booking.' },
          { title: 'A reputation shaped by results', description: 'Client recommendations and repeated bookings reflect consistent execution quality.' },
          { title: 'Professional communication', description: 'We explain options clearly and help clients decide without pressure or vague promises.' },
        ],
        assurances: [
          'Operational quality is treated as seriously as the venue appearance itself.',
          'Expectations and booking terms are clarified before commitment.',
          'The client journey is handled with respect for timing and occasion sensitivity.',
        ],
        steps: [
          { label: '01', title: 'Listen professionally', description: 'We begin by understanding what the family or host genuinely wants from the occasion.' },
          { label: '02', title: 'Share practical experience', description: 'We guide you toward the options that deserve attention and explain the differences clearly.' },
          { label: '03', title: 'Deliver on the trust', description: 'Our goal is for you to leave the experience ready to recommend the venue with confidence.' },
        ],
        primaryAction: { label: 'Explore the Packages', href: '/packages' },
        secondaryAction: { label: 'Contact Us', href: '/contact' },
      },
    },
  });

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground videoSrc={aboutHeroVideo.src} posterSrc={aboutHeroVideo.posterSrc} overlayOpacity={0.3} />
        <div className="relative z-10 px-4 pt-6 text-center sm:pt-20">
          <AnimatedSection>
            <div className="mb-4 flex items-center justify-center gap-2">
              <Sparkles className="text-yellow-400" size={20} />
              <span className="text-sm font-medium uppercase tracking-widest text-yellow-400">
                {content.heroBadge}
              </span>
            </div>
            <h1 className="mb-4 text-4xl font-bold gold-text sm:text-5xl md:text-6xl lg:text-7xl">
              {content.heroTitle}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/70">
              {content.heroDescription}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <AnimatedSection animation="slideRight">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <img
                      src="/images/gallery-1.jpg"
                      alt="Qasr Tayiba"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                </div>
                <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-yellow-600/30" />
                <div className="absolute -right-6 -top-6 -z-10 h-24 w-24 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-yellow-600/30" />
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideLeft" delay={0.2}>
              <div className="mb-4 flex items-center gap-2">
                <Gem className="text-yellow-400" size={24} />
                <span className="text-sm font-medium uppercase tracking-wider text-yellow-400">
                  {content.storyBadge}
                </span>
              </div>

              <h2 className="mb-6 text-3xl font-bold gold-text sm:text-4xl">
                {content.storyTitle}
              </h2>

              {content.storyParagraphs.map((paragraph) => (
                <p key={paragraph} className="mb-4 text-base leading-7 text-white/75 sm:mb-5 sm:text-lg sm:leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-2 gap-4">
                {content.storyStats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-2xl font-bold gold-text">
                      <CountUp end={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-8">
            <AnimatedSection animation="slideRight">
              <div className="h-full rounded-2xl border border-yellow-400/20 bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 p-6 sm:p-8">
                <Eye className="mb-6 text-yellow-400" size={48} />
                <h3 className="mb-4 text-2xl font-bold text-white">{content.visionTitle}</h3>
                <p className="leading-relaxed text-white/70">{content.visionDescription}</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideLeft" delay={0.2}>
              <div className="h-full rounded-2xl border border-yellow-400/20 bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 p-6 sm:p-8">
                <Target className="mb-6 text-yellow-400" size={48} />
                <h3 className="mb-4 text-2xl font-bold text-white">{content.missionTitle}</h3>
                <p className="leading-relaxed text-white/70">{content.missionDescription}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#1A1A1A] py-14 sm:py-20">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212,175,55,0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <Crown className="mx-auto mb-4 text-yellow-400" size={40} />
            <h2 className="mb-4 text-3xl font-bold gold-text sm:text-4xl">
              {content.valuesTitle}
            </h2>
            <p className="mx-auto max-w-2xl text-white/60">
              {content.valuesSubtitle}
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all hover:border-yellow-400/50">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 transition-transform group-hover:scale-110">
                    <value.icon className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{value.title}</h3>
                  <p className="text-sm text-white/60">{value.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <TrendingUp className="mx-auto mb-4 text-yellow-400" size={40} />
            <h2 className="mb-4 text-3xl font-bold gold-text sm:text-4xl">
              {content.journeyTitle}
            </h2>
            <p className="text-white/60">{content.journeySubtitle}</p>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute bottom-0 right-4 top-0 w-0.5 bg-gradient-to-b from-yellow-500 via-yellow-400 to-yellow-600 sm:right-1/2 sm:translate-x-1/2" />

            {content.milestones.map((milestone, index) => (
              <AnimatedSection key={`${milestone.year}-${milestone.title}`} delay={index * 0.1}>
                <div
                  className={`relative mb-6 flex items-center gap-4 sm:mb-8 sm:gap-8 ${
                    index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 text-right sm:text-center">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-all hover:border-yellow-400/30">
                      <span className="text-xl font-bold text-yellow-400">{milestone.year}</span>
                      <h3 className="mt-2 font-semibold text-white">{milestone.title}</h3>
                      <p className="mt-1 text-sm text-white/60">{milestone.desc}</p>
                    </div>
                  </div>
                  <div className="z-10 h-8 w-8 flex-shrink-0 rounded-full border-4 border-[#0D0D0D] bg-yellow-500" />
                  <div className="hidden flex-1 sm:block" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8 text-center">
            <Shield className="mx-auto mb-4 text-yellow-400" size={40} />
            <h2 className="text-2xl font-bold gold-text sm:text-3xl">
              {content.certificationsTitle}
            </h2>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-4">
            {content.certifications.map((item, index) => (
              <AnimatedSection key={item} delay={index * 0.05}>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3">
                  <CheckCircle className="text-yellow-400" size={18} />
                  <span className="text-sm text-white/80">{item}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <PageConversionSection
        content={content.conversion as typeof pageConversionThemes.about}
        className="bg-[#101010]"
      />

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <Star className="mx-auto mb-4 text-yellow-400" size={40} />
            <h2 className="text-3xl font-bold gold-text sm:text-4xl">
              {content.whyTitle}
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {content.reasons.map((reason, index) => (
              <AnimatedSection key={reason} delay={index * 0.05}>
                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-yellow-400/30">
                  <CheckCircle className="flex-shrink-0 text-yellow-400" size={24} />
                  <span className="text-white/80">{reason}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
