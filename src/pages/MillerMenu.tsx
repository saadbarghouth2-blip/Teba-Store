import { ArrowUpRight, Download, FileText, ScrollText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { pickLocalized } from '../lib/locale';

const pdfUrl = encodeURI('/images/منيو ميلر final all.pdf');

const MillerMenu = () => {
  const { i18n } = useTranslation();

  const content = pickLocalized(i18n.language, {
    ar: {
      eyebrow: 'ملف PDF كامل',
      title: 'منيو ميلر الكامل',
      subtitle:
        'صفحة مخصصة لعرض ملف المنيو بالكامل داخل الموقع مع إمكانية الفتح في تبويب جديد أو تحميل النسخة الأصلية مباشرة.',
      openLabel: 'فتح المنيو',
      downloadLabel: 'تحميل الملف',
      backLabel: 'الرجوع لصفحة المنيو',
      viewerTitle: 'عارض منيو ميلر الكامل',
      viewerHint:
        'إذا لم تظهر المعاينة على جهازك، استخدم زر فتح المنيو أو التحميل للوصول إلى الملف مباشرة.',
      detailsTitle: 'تفاصيل الملف',
      details: [
        { label: 'النوع', value: 'PDF كامل' },
        { label: 'المحتوى', value: 'المنيو الأصلي بجميع صفحاته' },
        { label: 'طريقة العرض', value: 'معاينة مباشرة داخل الموقع' },
      ],
      notesTitle: 'ماذا ستجد هنا؟',
      notes: [
        'عرض مباشر للمنيو الكامل داخل صفحة مستقلة.',
        'زر سريع لفتح الملف في تبويب جديد عند الحاجة.',
        'إمكانية تحميل النسخة الأصلية كما هي من داخل المشروع.',
      ],
    },
    en: {
      eyebrow: 'Full PDF File',
      title: 'Miller Full Menu',
      subtitle:
        'A dedicated page that shows the full menu PDF inside the site, with quick options to open it in a new tab or download the original file.',
      openLabel: 'Open Menu',
      downloadLabel: 'Download File',
      backLabel: 'Back to Menu Page',
      viewerTitle: 'Miller full menu viewer',
      viewerHint:
        'If the embedded preview does not appear on your device, use the open or download action to access the original file directly.',
      detailsTitle: 'File Details',
      details: [
        { label: 'Type', value: 'Full PDF' },
        { label: 'Content', value: 'Original menu with all pages' },
        { label: 'Display', value: 'Embedded site preview' },
      ],
      notesTitle: 'What is on this page?',
      notes: [
        'A direct embedded preview of the full menu.',
        'A quick action to open the PDF in a separate tab.',
        'A download option for the original file from the project assets.',
      ],
    },
  });

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#120e05]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.1),transparent_42%),linear-gradient(180deg,rgba(5,5,5,0.7),rgba(6,6,6,0.84)),linear-gradient(135deg,rgba(255,255,255,0.02),transparent_55%)]" />
        <div className="absolute inset-0 bg-cover bg-center opacity-14" style={{ backgroundImage: 'url(/images/gallery-4.jpg)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <FileText size={16} />
              <span>{content.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight text-white">
              {content.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              {content.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-500 px-6 py-3 font-semibold text-[#1A1A1A] transition hover:bg-yellow-400"
              >
                <ArrowUpRight size={18} />
                <span>{content.openLabel}</span>
              </a>

              <a
                href={pdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-yellow-400/40 hover:bg-white/10"
              >
                <Download size={18} />
                <span>{content.downloadLabel}</span>
              </a>

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
              >
                <ScrollText size={18} />
                <span>{content.backLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="space-y-6">
              <div className="rounded-[28px] border border-white/10 bg-black/25 p-6 backdrop-blur-sm">
                <h2 className="text-xl font-semibold text-white">{content.detailsTitle}</h2>
                <div className="mt-5 space-y-4">
                  {content.details.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-white/45">{item.label}</p>
                      <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-black/25 p-6 backdrop-blur-sm">
                <h2 className="text-xl font-semibold text-white">{content.notesTitle}</h2>
                <div className="mt-5 space-y-3">
                  {content.notes.map((note) => (
                    <div key={note} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-white/70">
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/30">
              <div className="overflow-hidden rounded-[24px] bg-white">
                <iframe
                  src={`${pdfUrl}#view=FitH`}
                  title={content.viewerTitle}
                  className="h-[78vh] min-h-[720px] w-full bg-white"
                />
              </div>
              <p className="px-2 pt-4 text-sm leading-relaxed text-white/55">
                {content.viewerHint}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MillerMenu;
