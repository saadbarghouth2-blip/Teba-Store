import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Images,
  LayoutTemplate,
  ScrollText,
  X,
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import VideoBackground from '../components/VideoBackground';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { pickLocalized } from '../lib/locale';
import { cn } from '../lib/utils';

type BrochurePage = {
  id: string;
  title: string;
  caption: string;
  image: string;
};

type BrochureSection = {
  id: string;
  label: string;
  title: string;
  description: string;
  pages: BrochurePage[];
};

type SelectedBrochure = {
  sectionId: string;
  index: number;
};

const MenuBrochure = () => {
  const { i18n } = useTranslation();
  const [selectedBrochure, setSelectedBrochure] = useState<SelectedBrochure | null>(null);
  const brochureHeroVideo = { src: '/images/VTZN3335.MP4', posterSrc: '' };
  const brochurePdfUrl = encodeURI('/images/منيو ميلر final all.pdf');

  const content = useMemo(
    () =>
      pickLocalized(i18n.language, {
        ar: {
          badge: 'المنيو الورقي',
          title: 'المنيو الورقي بترتيب أوضح وتجربة أسهل',
          description:
            'صفحة مخصصة لعرض الصفحات الأصلية كما هي، لكن ضمن ترتيب أنظف يساعد العميل يراجع كل جزء بسرعة ويفهم الخيارات بدون تشتيت أو تنقل كثير.',
          backLabel: 'الرجوع لصفحة المنيو',
          jumpLabel: 'ابدأ من أول قسم',
          pdfLabel: 'فتح الملف الكامل PDF',
          sections: [
            {
              id: 'miller-pages',
              label: 'منيو Miller الكامل',
              title: 'صفحات منيو Miller كاملة بالترتيب',
              description: 'هذا هو العرض الكامل لصفحات ملف Miller كما ظهرت في الـ PDF الأصلي، مرتبة بشكل مريح وواضح ليسهل تصفحها خصوصًا من الجوال.',
              pages: [
                {
                  id: 'page-1',
                  title: 'صفحة Miller 1',
                  caption: 'الصفحة الأولى من منيو Miller الورقي.',
                  image: '/images/menu-items/page-1.jpg',
                },
                {
                  id: 'page-2',
                  title: 'صفحة Miller 2',
                  caption: 'الصفحة الثانية من منيو Miller الورقي.',
                  image: '/images/menu-items/page-2.jpg',
                },
                {
                  id: 'page-3',
                  title: 'صفحة Miller 3',
                  caption: 'الصفحة الثالثة من منيو Miller الورقي.',
                  image: '/images/menu-items/page-3.jpg',
                },
                {
                  id: 'page-4',
                  title: 'صفحة Miller 4',
                  caption: 'الصفحة الرابعة من منيو Miller الورقي.',
                  image: '/images/menu-items/page-4.jpg',
                },
                {
                  id: 'page-5',
                  title: 'صفحة Miller 5',
                  caption: 'الصفحة الخامسة من منيو Miller الورقي.',
                  image: '/images/menu-items/page-5.jpg',
                },
                {
                  id: 'page-6',
                  title: 'صفحة Miller 6',
                  caption: 'الصفحة السادسة من منيو Miller الورقي.',
                  image: '/images/menu-items/page-6.jpg',
                },
                {
                  id: 'page-7',
                  title: 'صفحة Miller 7',
                  caption: 'الصفحة السابعة من منيو Miller الورقي.',
                  image: '/images/menu-items/page-7.jpg',
                },
              ],
            },
            {
              id: 'taibah-buffet',
              label: 'بوفيه قصر طيبة',
              title: 'الصفحات الأصلية لبوفيه قصر طيبة',
              description: 'يشمل هذا القسم الصفحات المرجعية الخاصة بالباقة الفضية والذهبية، حتى تكون المقارنة البصرية بينهما أسرع وأوضح من أول نظرة.',
              pages: [
                {
                  id: 'buffet-silver',
                  title: 'الباقة الفضية',
                  caption: 'الصفحة الأصلية للباقة الفضية بكل أقسامها وعناصرها.',
                  image: '/images/menu-items/buffet-silver.jpg',
                },
                {
                  id: 'buffet-gold',
                  title: 'الباقة الذهبية',
                  caption: 'الصفحة الأصلية للباقة الذهبية كما ظهرت في المنيو الورقي.',
                  image: '/images/menu-items/buffet-gold.jpg',
                },
              ],
            },
            {
              id: 'dessert-lists',
              label: 'قوائم الحلى',
              title: 'المرجع الورقي لبوفيه الحلى',
              description: 'صفحة مرجعية واحدة توضح مستويات بوفيه الحلى الثلاثة وما يضاف في كل مستوى بشكل مختصر وواضح.',
              pages: [
                {
                  id: 'dessert-buffet-lists',
                  title: 'قوائم بوفيه الحلى',
                  caption: 'الصفحة الأصلية التي تجمع مستويات الحلى الثلاثة في مرجع واحد.',
                  image: '/images/menu-items/buffet-dessert-lists.jpg',
                },
              ],
            },
            {
              id: 'miller-bundles',
              label: 'باقات Miller',
              title: 'الباقات الجاهزة حسب عدد الضيوف',
              description: 'يعرض هذا القسم الباقات الورقية الجاهزة المقترحة لعدد 120 و160 و200 شخص، لتسهيل الاختيار السريع حسب حجم المناسبة.',
              pages: [
                {
                  id: 'package-120',
                  title: 'باقة 120 شخص',
                  caption: 'الصفحة الأصلية للباقة الجاهزة المقترحة لـ 120 ضيفًا.',
                  image: '/images/menu-items/package-120.jpg',
                },
                {
                  id: 'package-160',
                  title: 'باقة 160 شخص',
                  caption: 'الصفحة الأصلية للباقة الجاهزة المقترحة لـ 160 ضيفًا.',
                  image: '/images/menu-items/package-160.jpg',
                },
                {
                  id: 'package-200',
                  title: 'باقة 200 شخص',
                  caption: 'الصفحة الأصلية للباقة الجاهزة المقترحة لـ 200 ضيف.',
                  image: '/images/menu-items/package-200.jpg',
                },
              ],
            },
          ] satisfies BrochureSection[],
          openLabel: 'عرض الصفحة',
          sectionJump: 'التنقل السريع',
          sectionHint: 'اختر القسم الذي تريد مراجعته، ثم افتح أي صفحة بحجم أكبر لقراءة التفاصيل براحة.',
        },
        en: {
          badge: 'Paper Menu',
          title: 'The paper menu, clearer and easier to browse',
          description:
            'This page is dedicated to the original brochure pages shown as organized images, so visitors can review the menu calmly without getting lost in a heavier interactive flow.',
          backLabel: 'Back to menu page',
          jumpLabel: 'Start from the first section',
          pdfLabel: 'Open full PDF',
          sections: [
            {
              id: 'miller-pages',
              label: 'Full Miller Menu',
              title: 'All Miller menu pages in order',
              description: 'This section presents the complete Miller PDF pages in a cleaner, more comfortable layout that is especially easier to browse on mobile.',
              pages: [
                {
                  id: 'page-1',
                  title: 'Miller page 1',
                  caption: 'The first printed menu page.',
                  image: '/images/menu-items/page-1.jpg',
                },
                {
                  id: 'page-2',
                  title: 'Miller page 2',
                  caption: 'The second printed menu page.',
                  image: '/images/menu-items/page-2.jpg',
                },
                {
                  id: 'page-3',
                  title: 'Miller page 3',
                  caption: 'The third printed menu page.',
                  image: '/images/menu-items/page-3.jpg',
                },
                {
                  id: 'page-4',
                  title: 'Miller page 4',
                  caption: 'The fourth printed menu page.',
                  image: '/images/menu-items/page-4.jpg',
                },
                {
                  id: 'page-5',
                  title: 'Miller page 5',
                  caption: 'The fifth printed menu page.',
                  image: '/images/menu-items/page-5.jpg',
                },
                {
                  id: 'page-6',
                  title: 'Miller page 6',
                  caption: 'The sixth printed menu page.',
                  image: '/images/menu-items/page-6.jpg',
                },
                {
                  id: 'page-7',
                  title: 'Miller page 7',
                  caption: 'The seventh printed menu page.',
                  image: '/images/menu-items/page-7.jpg',
                },
              ],
            },
            {
              id: 'taibah-buffet',
              label: 'Taibah Buffet',
              title: 'Main buffet pages',
              description: 'A direct view of the original silver and gold buffet pages from the printed brochure.',
              pages: [
                {
                  id: 'buffet-silver',
                  title: 'Silver buffet',
                  caption: 'The original printed silver buffet page.',
                  image: '/images/menu-items/buffet-silver.jpg',
                },
                {
                  id: 'buffet-gold',
                  title: 'Gold buffet',
                  caption: 'The original printed gold buffet page.',
                  image: '/images/menu-items/buffet-gold.jpg',
                },
              ],
            },
            {
              id: 'dessert-lists',
              label: 'Dessert Lists',
              title: 'Dessert buffet lists',
              description: 'The original page that combines the dessert buffet levels in one clear visual reference.',
              pages: [
                {
                  id: 'dessert-buffet-lists',
                  title: 'Dessert buffet lists',
                  caption: 'A unified printed reference for the three dessert levels.',
                  image: '/images/menu-items/buffet-dessert-lists.jpg',
                },
              ],
            },
            {
              id: 'miller-bundles',
              label: 'Miller Bundles',
              title: 'Prepared bundles by guest count',
              description: 'The printed bundle pages for 120, 160, and 200 guests in a simpler organized view.',
              pages: [
                {
                  id: 'package-120',
                  title: '120-guest bundle',
                  caption: 'Prepared bundle page for 120 guests.',
                  image: '/images/menu-items/package-120.jpg',
                },
                {
                  id: 'package-160',
                  title: '160-guest bundle',
                  caption: 'Prepared bundle page for 160 guests.',
                  image: '/images/menu-items/package-160.jpg',
                },
                {
                  id: 'package-200',
                  title: '200-guest bundle',
                  caption: 'Prepared bundle page for 200 guests.',
                  image: '/images/menu-items/package-200.jpg',
                },
              ],
            },
          ] satisfies BrochureSection[],
          openLabel: 'Open image',
          sectionJump: 'Quick navigation',
          sectionHint: 'Choose a section first, then open any image in a larger view.',
        },
      }),
    [i18n.language]
  );

  const currentSection = selectedBrochure
    ? content.sections.find((section) => section.id === selectedBrochure.sectionId) ?? null
    : null;

  const currentPage =
    currentSection && selectedBrochure
      ? currentSection.pages[selectedBrochure.index] ?? null
      : null;

  const openPage = (sectionId: string, index: number) => {
    setSelectedBrochure({ sectionId, index });
  };

  const stepPage = (direction: 1 | -1) => {
    if (!currentSection || !selectedBrochure) return;
    const nextIndex =
      (selectedBrochure.index + direction + currentSection.pages.length) % currentSection.pages.length;
    setSelectedBrochure({ sectionId: currentSection.id, index: nextIndex });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#0A0A0A]">
      <section className="relative flex min-h-[68vh] items-center overflow-hidden border-b border-white/10 sm:min-h-[78vh]">
        <VideoBackground
          videoSrc={brochureHeroVideo.src}
          posterSrc={brochureHeroVideo.posterSrc}
          overlayOpacity={0.42}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.12),transparent_34%),linear-gradient(180deg,rgba(8,8,8,0.18),rgba(8,8,8,0.72)),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_50%)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-24">
          <AnimatedSection className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <ScrollText size={16} />
              <span>{content.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-6xl">
              {content.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/70 md:text-lg">
              {content.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3.5 font-semibold text-[#111111] transition hover:from-yellow-400 hover:to-yellow-500"
              >
                <ArrowUpRight size={18} />
                <span>{content.backLabel}</span>
              </Link>
              <a
                href={`#${content.sections[0]?.id ?? 'taibah-buffet'}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-yellow-400/35 hover:bg-white/10"
              >
                <LayoutTemplate size={18} />
                <span>{content.jumpLabel}</span>
              </a>
              <a
                href={brochurePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-yellow-400/35 hover:bg-white/10"
              >
                <FileText size={18} />
                <span>{content.pdfLabel}</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="sticky top-[84px] z-20 border-b border-white/10 bg-black/55 backdrop-blur-2xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-300">{content.sectionJump}</p>
              <p className="mt-1 text-sm text-white/55">{content.sectionHint}</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {content.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex shrink-0 snap-start items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:border-yellow-400/30 hover:text-white"
                >
                  <span>{section.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 md:py-14">
        <div className="space-y-12">
          {content.sections.map((section, sectionIndex) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-36 rounded-[32px] border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:p-8"
            >
              <AnimatedSection delay={sectionIndex * 0.04}>
                <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
                      <Images size={15} />
                      <span>{section.label}</span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{section.title}</h2>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
                      {section.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              <div className="grid gap-5 md:grid-cols-2">
                {section.pages.map((page, pageIndex) => (
                  <AnimatedSection key={page.id} delay={pageIndex * 0.04}>
                    <button
                      type="button"
                      onClick={() => openPage(section.id, pageIndex)}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#121212] text-right shadow-[0_24px_70px_rgba(0,0,0,0.28)] transition hover:border-yellow-400/25"
                    >
                      <div
                        className={cn(
                          'relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%),linear-gradient(180deg,#1e1b16,#0f0f0f)] p-4',
                          section.id === 'miller-pages'
                            ? 'aspect-[4/5] sm:aspect-[3/4]'
                            : 'aspect-[16/10] sm:aspect-[4/3]'
                        )}
                      >
                        <img
                          src={page.image}
                          alt={page.title}
                          className="h-full w-full rounded-[22px] object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex flex-1 flex-col gap-3 p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-xl font-semibold text-white">{page.title}</h3>
                            <p className="mt-2 line-clamp-2 text-sm leading-7 text-white/62">
                              {page.caption}
                            </p>
                          </div>
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition group-hover:bg-yellow-400 group-hover:text-[#111111]">
                            <ArrowUpRight size={18} />
                          </div>
                        </div>
                        <div className="inline-flex items-center gap-2 text-sm text-yellow-300">
                          <span>{content.openLabel}</span>
                        </div>
                      </div>
                    </button>
                  </AnimatedSection>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <Dialog open={!!currentPage} onOpenChange={() => setSelectedBrochure(null)}>
        <DialogContent
          showCloseButton={false}
          className="h-[92vh] max-w-[96vw] overflow-hidden border-yellow-400/20 bg-black/90 p-0 shadow-2xl shadow-black/50 sm:max-w-7xl"
        >
          {currentPage && currentSection && (
            <div className="relative flex h-full flex-col">
              <button
                type="button"
                onClick={() => setSelectedBrochure(null)}
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/45 text-white/80 backdrop-blur-md transition hover:bg-white/10 hover:text-white"
              >
                <X size={22} />
              </button>

              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 pr-16 sm:px-6">
                <div className="min-w-0">
                  <p className="text-sm text-yellow-300">{currentSection.label}</p>
                  <h3 className="mt-1 truncate text-xl font-semibold text-white sm:text-2xl">
                    {currentPage.title}
                  </h3>
                  <p className="mt-2 hidden max-w-3xl text-sm leading-7 text-white/58 sm:block">
                    {currentPage.caption}
                  </p>
                </div>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-6">
                <img
                  src={currentPage.image}
                  alt={currentPage.title}
                  className="h-full w-full rounded-[24px] object-contain"
                />

                {currentSection.pages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepPage(-1)}
                      className={cn(
                        'absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/45 text-white/85 backdrop-blur-md transition hover:bg-white/10 hover:text-white',
                        i18n.dir() === 'rtl' ? 'right-3 sm:right-5' : 'left-3 sm:left-5'
                      )}
                    >
                      {i18n.dir() === 'rtl' ? <ChevronRight size={26} /> : <ChevronLeft size={26} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPage(1)}
                      className={cn(
                        'absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/45 text-white/85 backdrop-blur-md transition hover:bg-white/10 hover:text-white',
                        i18n.dir() === 'rtl' ? 'left-3 sm:left-5' : 'right-3 sm:right-5'
                      )}
                    >
                      {i18n.dir() === 'rtl' ? <ChevronLeft size={26} /> : <ChevronRight size={26} />}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MenuBrochure;
