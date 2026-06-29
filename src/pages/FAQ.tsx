import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, HelpCircle, MessageCircle, Send, Sparkles } from 'lucide-react';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';
import VideoBackground from '../components/VideoBackground';
import { mediaVideos } from '../data/mediaLibrary';
import { localizeMediaVideos } from '../lib/mediaLocale';

const FAQ = () => {
  const { t, i18n } = useTranslation();
  const localizedVideos = localizeMediaVideos(mediaVideos, i18n.language);
  const heroVideo = localizedVideos[6] ?? localizedVideos[0];

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [userQuestion, setUserQuestion] = useState('');

  const content = pickLocalized(i18n.language, {
    ar: {
      finalTitle: 'لم تجد إجابة لسؤالك؟',
      finalDescription: 'نحن هنا لخدمتك. اكتب سؤالك وسنقوم بالرد عليك شخصياً ومباشرة عبر الواتساب لتوضيح كافة التفاصيل لليلتك الكبرى.',
      finalCta: 'أرسل سؤالك',
      inputPlaceholder: 'اكتب سؤالك أو استفسارك هنا...',
      conversion: pageConversionThemes.faq,
      faqs: [
        {
          q: "كم عدد الضيوف الذي تتسع له قاعات قصر طيبة؟",
          a: "قصر طيبة يضم قاعات فسيحة مصممة لتستوعب المناسبات الكبرى بكل أريحية. قاعة الرجال تتسع براحة تامة لأكثر من 500 ضيف، بينما قاعة النساء مصممة لتستوعب حتى 600 ضيفة مع توفير مساحات واسعة للحركة والرقص ونقاط التقاط الصور، لضمان راحة جميع الحاضرين."
        },
        {
          q: "هل تقدمون خدمات الضيافة والبوفيه المفتوح ضمن الحجز؟",
          a: "نعم بكل تأكيد. نفخر في قصر طيبة بتقديم قوائم طعام ملكية وبوفيه مفتوح يضم أشهى المأكولات الشرقية والغربية، تحت إشراف أمهر الطهاة. يمكنكم أيضاً تخصيص قائمة الطعام بما يتناسب مع ذوقكم الخاص وميزانيتكم وضبط أدق التفاصيل في جلسة تذوق تسبق المناسبة."
        },
        {
          q: "هل يتوفر جناح خاص ومجهز لتجهيز العروس؟",
          a: "نولي اهتماماً بالغاً براحة العروس في ليلتها الكبرى. لذا وفرنا جناحاً ملكياً فخماً ومجهزاً بالكامل بإضاءات ممتازة ومدروسة للتصوير ومرايا واسعة، ليكون المكان المثالي لاستعداد العروس براحة وخصوصية تامة مع مرافقاتها وعائلتها."
        },
        {
          q: "هل يمكننا تخصيص الكوشة وتنسيق الديكورات بأنفسنا؟",
          a: "بالتأكيد. نوفر خدمات متكاملة لتنسيق القاعة وتصميم الكوشة عبر فريق متخصص من المصممين لدينا لضمان التناغم. كما نسمح للعملاء بالتعاقد مع مصممين وتنسيقات خارجية إذا رغبوا في ذلك، مع توفير كافة التسهيلات لهم للدخول قبل المناسبة بوقت كافٍ."
        },
        {
          q: "كيف يتم تأكيد الحجز وما هي سياسة الدفع المتبعة؟",
          a: "يتم تأكيد الحجز مبدئياً عبر توقيع العقد ودفع عربون متفق عليه لضمان التاريخ. يجب سداد الدفعة المتبقية قبل موعد المناسبة بفترة محددة يتم توضيحها ومناقشتها في العقد بكل شفافية. ننصح دائماً بالحجز المبكر خصوصاً في مواسم الإجازات."
        },
        {
          q: "ما هي سياستكم في حال احتجنا لتأجيل أو إلغاء المناسبة لظرف طارئ؟",
          a: "نتفهم تماماً أن الظروف قد تتغير خارج الإرادة. نتيح إمكانية تأجيل الموعد لمرة واحدة مجاناً شريطة إبلاغنا قبل الموعد بوقت كافٍ (حسب ما ينص عليه العقد) وتوفر الموعد البديل. للإلغاء، يتم تطبيق سياسة استرجاع وتسوية مسجلة بوضوح ودقة في وثيقة الحجز لضمان حق الطرفين."
        },
        {
          q: "هل أجهزة الصوت (DJ) والإضاءة متوفرة لديكم؟",
          a: "قاعاتنا مجهزة بأحدث وأرقى أنظمة الصوت العالمية والإضاءة المدمجة بالليزر والمؤثرات البصرية. نوفر أيضاً خدمة الـ DJ الاحترافي والمشغلة الصوتية لقاعة النساء. ويمكنكم أيضاً جلب فرقة موسيقية أو طقاقات وسنقوم بتوصيلهم بأنظمتنا الصوتية الفائقة."
        },
        {
          q: "هل توفرون عمال وعاملات ضيافة وتفتيش للجوالات؟",
          a: "نعم، الخصوصية والخدمة الفاخرة هما أولويتنا. نوفر طاقم ضيافة احترافي ومدرب بزي رسمي أنيق لقاعة الرجال. وفي قاعة النساء، نوفر مشرفات وعاملات ضيافة بالإضافة لمسؤولات استلام وتفتيش الجوالات لضمان الخصوصية التامة للعائلات."
        },
        {
          q: "هل تتوفر مواقف كافية وآمنة لسيارات الضيوف؟",
          a: "نعم، يحيط بالقصر مساحات ومواقف سيارات واسعة ومضاءة جيداً وآمنة تماماً لتستوعب سيارات جميع الضيوف براحة وسهولة، مع توفر فريق أمني لتنظيم حركة السير وتسهيل الدخول والخروج."
        },
        {
          q: "هل يمكننا الحضور لرؤية القاعة على أرض الواقع؟",
          a: "بكل سرور! نحن نرحب بزيارتكم في أي وقت لعمل جولة ميدانية لرؤية القاعات والمرافق وجناح العروس، ومناقشة كافة التفاصيل وجهاً لوجه مع فريق المبيعات لدينا."
        }
      ]
    },
    en: {
      finalTitle: 'Didn\'t find your answer?',
      finalDescription: 'We are here to serve you. Write your question, and we will reply to you personally and directly via WhatsApp with all the details for your big night.',
      finalCta: 'Send Question',
      inputPlaceholder: 'Type your question or inquiry here...',
      conversion: pageConversionThemes.faq,
      faqs: [
        {
          q: "What is the maximum capacity of Qasr Tayiba's halls?",
          a: "Qasr Tayiba features spacious halls designed to host grand celebrations with ease. The Men's hall comfortably welcomes more than 500 guests, while the Women's hall is thoughtfully arranged for up to 600 guests, with generous space for movement, dancing, and photography."
        },
        {
          q: "Do you provide hospitality services and open buffet catering?",
          a: "Absolutely. We pride ourselves on offering luxurious royal menus and extensive open buffets featuring the finest Eastern and Western cuisines, prepared by highly skilled chefs. You can also fully customize the menu to match your taste and budget, which can be confirmed during an exclusive tasting session before the event."
        },
        {
          q: "Is there a dedicated, fully-equipped Bridal Suite?",
          a: "The bride's comfort on her big night is our utmost priority. We provide a luxurious, fully-equipped royal suite featuring professional lighting designed for photography and expansive mirrors. It's the perfect serene space for the bride to prepare in complete privacy with her family and attendants."
        },
        {
          q: "Can we customize the stage (Kosha) and floral decorations ourselves?",
          a: "Yes, certainly. We offer comprehensive hall decoration and stage design services through our specialized in-house design team to ensure perfect harmony. We also warmly welcome clients to hire external decorators and third-party vendors, providing them all necessary facilities and early access to set up."
        },
        {
          q: "What is your booking confirmation and payment policy?",
          a: "Booking is initially confirmed upon signing the contract and paying an agreed-upon deposit to secure your date. The remaining balance must be settled prior to the event date, as transparently scheduled in the contract. We highly recommend early booking, especially during peak holiday seasons."
        },
        {
          q: "What happens if we need to postpone or cancel the event due to an emergency?",
          a: "We fully understand that uncontrollable circumstances arise. We offer a one-time complimentary postponement, provided we are notified sufficiently in advance (as per the contract) and an alternative date is available. For cancellations, a clear refund and settlement policy outlined in the booking document strictly applies to protect both parties."
        },
        {
          q: "Are DJ, sound systems, and lighting provided?",
          a: "Our halls are outfitted with state-of-the-art international sound systems and integrated laser lighting with visual effects. We provide professional DJ services and female sound operators for the Women's hall. You are also welcome to bring your own band or performers, and we'll seamlessly connect them to our premium acoustic systems."
        },
        {
          q: "Do you provide hospitality staff and phone security/confiscation for the Women's hall?",
          a: "Yes, privacy and luxurious service are our top priorities. We provide a highly trained professional male hospitality team in elegant uniforms for the Men's hall. For the Women's hall, we deploy specialized female supervisors, waitstaff, and dedicated phone security personnel to ensure complete privacy for families."
        },
        {
          q: "Is there sufficient and secure parking for guests?",
          a: "Yes, the Palace is surrounded by expansive, well-lit, and entirely secure parking lots accommodating all guest vehicles comfortably. A dedicated security team manages traffic flow to ensure extremely smooth entry and exit."
        },
        {
          q: "Can we visit to see the venue in person?",
          a: "It would be our pleasure! We welcome you to visit at any time for a comprehensive on-site tour to see the halls, facilities, and the Bridal Suite, and to discuss all details face-to-face with our sales team."
        }
      ]
    }
  });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;
    
    // Saudi Arabia country code +966 for 0553335623
    const phoneNumber = "966553335623"; 
    
    // Format the message
    const greeting = i18n.language === 'ar' ? 'مرحباً إدارة قصر طيبة، لدي استفسار بخصوص الحجوزات:' : 'Hello Qasr Tayiba team, I have an inquiry regarding bookings:';
    const message = encodeURIComponent(`${greeting}\n\n${userQuestion}`);
    
    // Open WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    
    // Optionally clear the input
    // setUserQuestion('');
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <section className="relative flex min-h-[30vh] items-center justify-center overflow-hidden sm:h-[45vh]">
        <VideoBackground
          videoSrc={heroVideo.src}
          posterSrc={heroVideo.posterSrc}
          overlayOpacity={0.88}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
        <div className="relative z-20 text-center px-4 mt-16 sm:mt-24">
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-yellow-500/10 rounded-full mb-6 border border-yellow-500/20 shadow-[0_0_30px_rgba(212,175,55,0.2)]">
            <HelpCircle className="text-yellow-400" size={36} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black gold-text mb-4 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
            {t('faq.page.title')}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto drop-shadow-md">{t('faq.page.subtitle')}</p>
        </div>
      </section>

      <section className="relative py-16 sm:py-24 z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-4">
              <Sparkles size={16} />
              <span>{i18n.language === 'ar' ? 'معلومات شاملة' : 'Comprehensive Info'}</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              {i18n.language === 'ar' ? 'كل ما تحتاج لمعرفته لليلة مثالية' : 'Everything you need to know for a perfect night'}
            </h2>
          </div>

          <div className="space-y-4">
            {content.faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`bg-[#121212] rounded-[24px] border transition-all duration-300 overflow-hidden ${
                  openIndex === index 
                    ? 'border-yellow-500/30 shadow-[0_10px_30px_rgba(212,175,55,0.1)]' 
                    : 'border-white/5 hover:border-white/10 hover:bg-[#161616]'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 sm:p-8 text-right gap-6"
                >
                  <span className={`font-bold text-lg sm:text-xl leading-relaxed text-right transition-colors ${
                    openIndex === index ? 'text-yellow-400' : 'text-white'
                  }`}>
                    {faq.q}
                  </span>
                  <div className={`p-2 rounded-full border transition-all flex-shrink-0 ${
                    openIndex === index ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-white/5 border-white/10'
                  }`}>
                    <ChevronDown
                      className={`text-yellow-400 transition-transform duration-500 ${openIndex === index ? 'rotate-180' : ''}`}
                      size={20}
                    />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 sm:px-8 pb-8 pt-2 text-white/70 leading-loose text-[15px] sm:text-[16px]">
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Custom Question Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111] to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent_70%)]" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-4 bg-[#111] rounded-[24px] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mb-8 shrink-0 relative">
            <div className="absolute inset-0 rounded-[24px] bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 blur-xl" />
            <MessageCircle className="relative text-yellow-400" size={42} strokeWidth={1.5} />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            {content.finalTitle}
          </h2>
          <p className="text-white/70 mb-10 text-lg leading-relaxed max-w-2xl mx-auto">
            {content.finalDescription}
          </p>

          <form 
            onSubmit={handleWhatsAppSend}
            className="flex flex-col sm:flex-row items-stretch gap-4 max-w-3xl mx-auto"
          >
            <input
              type="text"
              value={userQuestion}
              onChange={(e) => setUserQuestion(e.target.value)}
              placeholder={content.inputPlaceholder}
              className="flex-1 bg-white/5 border border-white/10 rounded-[20px] px-6 py-4 text-white placeholder-white/40 focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all text-lg"
              dir="auto"
            />
            <button
              type="submit"
              disabled={!userQuestion.trim()}
              className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black rounded-[20px] font-bold text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
            >
              <Send size={22} strokeWidth={2.5} className="rtl:rotate-180" />
              <span>{content.finalCta}</span>
            </button>
          </form>

          <p className="mt-6 text-sm text-white/40 flex items-center justify-center gap-2">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             {i18n.language === 'ar' ? 'فريقنا متاح وسيرد عليك في أقرب وقت عبر خدمة الواتساب' : 'Our team is available and will reply to you shortly via WhatsApp'}
          </p>
        </div>
      </section>

      <PageConversionSection content={content.conversion as typeof pageConversionThemes.faq} className="bg-[#050505] border-t border-white/5" />
    </div>
  );
};

export default FAQ;
