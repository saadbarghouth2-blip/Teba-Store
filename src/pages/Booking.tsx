import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Users, Phone, Mail, User, MessageSquare, Check, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';
import VideoBackground from '../components/VideoBackground';
import { mediaVideos } from '../data/mediaLibrary';
import { localizeMediaVideos } from '../lib/mediaLocale';
import { isEmailJsConfigured, sendEmailJsTemplate } from '../lib/emailjs';
import { MENU_WHATSAPP_NUMBER } from '../lib/menuWhatsApp';

const Booking = () => {
  const { t, i18n } = useTranslation();
  const localizedVideos = localizeMediaVideos(mediaVideos, i18n.language);
  const heroVideo = localizedVideos[4] ?? localizedVideos[0];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    guests: '',
    package: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = pickLocalized(i18n.language, {
    ar: {
      personalInfo: 'المعلومات الشخصية',
      eventDetails: 'تفاصيل المناسبة',
      additionalNotes: 'ملاحظات إضافية',
      namePlaceholder: 'أدخل اسمك الكامل',
      eventTypePlaceholder: 'اختر نوع المناسبة',
      guestsPlaceholder: 'عدد الضيوف المتوقع',
      packagePlaceholder: 'اختر الباقة',
      notesPlaceholder: 'أي ملاحظات أو متطلبات خاصة...',
      customPrice: 'حسب الطلب',
      submitting: 'جاري الإرسال...',
      sendByWhatsApp: 'إرسال على واتساب',
      sendByEmail: 'إرسال بالإيميل',
      emailSuccess: 'تم إرسال طلب الحجز بالإيميل بنجاح.',
      emailConfigError: 'أضف VITE_EMAILJS_PUBLIC_KEY أولاً لتفعيل الإرسال بالإيميل.',
      emailError: 'تعذر إرسال الطلب بالإيميل حالياً.',
      infoCards: [
        { icon: Phone, title: 'اتصل بنا', value: '0553335623' },
        { icon: Calendar, title: 'مواعيد العمل', value: 'على مدار الساعة' },
        { icon: Check, title: 'تأكيد فوري', value: 'سنتواصل معك خلال 24 ساعة' },
      ],
      locationTitle: 'موقع استراتيجي في قلب جَدة',
      locationDescription: 'يقع قصر طيبة في نقطة وصول مثالية حيث يسهل الوصول إليه من كافة أرجاء المدينة. صُمم الموقع ليكون واجهتك المشرقة وقصرك الخاص الذي يستقبل ضيوفك برقي حقيقي، مع مواقف سيارات شاسعة ومريحة لضمان سلاسة حضورهم منذ اللحظة الأولى.',
      conversion: pageConversionThemes.booking,
    },
    en: {
      personalInfo: 'Personal Information',
      eventDetails: 'Event Details',
      additionalNotes: 'Additional Notes',
      namePlaceholder: 'Enter your full name',
      eventTypePlaceholder: 'Select event type',
      guestsPlaceholder: 'Expected number of guests',
      packagePlaceholder: 'Select a package',
      notesPlaceholder: 'Any notes or special requirements...',
      customPrice: 'Custom Quote',
      submitting: 'Sending...',
      sendByWhatsApp: 'Send via WhatsApp',
      sendByEmail: 'Send by email',
      emailSuccess: 'The booking request has been sent by email successfully.',
      emailConfigError: 'Add VITE_EMAILJS_PUBLIC_KEY first to enable email sending.',
      emailError: 'Failed to send the booking request by email.',
      infoCards: [
        { icon: Phone, title: 'Call Us', value: '0553335623' },
        { icon: Calendar, title: 'Working Hours', value: 'Available around the clock' },
        { icon: Check, title: 'Fast Confirmation', value: 'We will contact you within 24 hours' },
      ],
      locationTitle: 'Strategic Location in the Heart of Jeddah',
      locationDescription: 'Perfectly positioned for smooth access from every part of Jeddah. Qasr Tayiba is designed to welcome your guests with authentic elegance, supported by spacious and convenient parking that keeps their arrival comfortable from the very first moment.',
      conversion: {
        tone: 'gold',
        eyebrow: 'A Structured Start',
        title: 'The booking form is the beginning of a clear event journey',
        description:
          'Once you submit your details, our team starts organizing the information needed to guide you toward the right hall, package, and setup.',
        assuranceTitle: 'What happens after you send the request?',
        summary:
          'We review your date, event type, and guest count, then respond with the most suitable options so the next step feels clear and easy.',
        stepsTitle: 'How we handle booking requests',
        ctaTitle: 'Share your details and let us organize the next step with you',
        ctaDescription:
          'The more accurate your event details are, the faster we can prepare a useful response and a relevant booking recommendation.',
        highlights: [
          { title: 'Clear intake from the start', description: 'The form gives us the essentials we need to respond in a practical and organized way.' },
          { title: 'Faster matching', description: 'We can connect your request with the right package and setup without unnecessary back-and-forth.' },
          { title: 'A more professional journey', description: 'Your event moves from inquiry to planning on a much clearer foundation.' },
        ],
        assurances: [
          'Availability is reviewed based on the requested date and event type.',
          'Special notes are considered early, not as an afterthought.',
          'Our follow-up is based on the actual information you submit.',
        ],
        steps: [
          { label: '01', title: 'Submit the event details', description: 'You send the key details that define the request and the expected setup.' },
          { label: '02', title: 'Review the best options', description: 'We match the request with the most suitable hall, package, and support services.' },
          { label: '03', title: 'Move toward confirmation', description: 'Once the picture is clear, we proceed with the next booking and planning steps.' },
        ],
        primaryAction: { label: 'Complete the Booking Form', href: '/booking' },
        secondaryAction: { label: 'Call Us Now', href: 'tel:0553335623' },
      },
    },
  });

  const eventTypes = [
    { value: 'wedding', label: 'booking.event.wedding' },
    { value: 'engagement', label: 'booking.event.engagement' },
    { value: 'graduation', label: 'booking.event.graduation' },
    { value: 'birthday', label: 'booking.event.birthday' },
    { value: 'corporate', label: 'booking.event.corporate' },
    { value: 'other', label: 'booking.event.other' },
  ];

  const packages = [
    { value: 'basic', label: 'packages.basic.title', price: '35,000' },
    { value: 'standard', label: 'packages.standard.title', price: '40,000' },
    { value: 'premium', label: 'packages.premium.title', price: '45,000' },
    { value: 'custom', label: 'packages.custom.title', price: content.customPrice },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      eventType: '',
      eventDate: '',
      guests: '',
      package: '',
      notes: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!isEmailJsConfigured()) {
        toast.error(content.emailConfigError);
        return;
      }

      const eventLabel = eventTypes.find((type) => type.value === formData.eventType)?.label;
      const packageLabel = packages.find((pkg) => pkg.value === formData.package)?.label;
      const message = [
        i18n.language === 'ar' ? 'طلب حجز جديد' : 'New booking request',
        `${i18n.language === 'ar' ? 'الاسم' : 'Name'}: ${formData.name}`,
        `${i18n.language === 'ar' ? 'الجوال' : 'Phone'}: ${formData.phone}`,
        `${i18n.language === 'ar' ? 'الإيميل' : 'Email'}: ${formData.email || '-'}`,
        `${i18n.language === 'ar' ? 'نوع المناسبة' : 'Event type'}: ${eventLabel ? t(eventLabel) : formData.eventType}`,
        `${i18n.language === 'ar' ? 'تاريخ المناسبة' : 'Event date'}: ${formData.eventDate}`,
        `${i18n.language === 'ar' ? 'عدد الضيوف' : 'Guests'}: ${formData.guests}`,
        `${i18n.language === 'ar' ? 'الباقة' : 'Package'}: ${packageLabel ? t(packageLabel) : formData.package}`,
        `${i18n.language === 'ar' ? 'الملاحظات' : 'Notes'}: ${formData.notes || '-'}`,
      ].join('\n');

      await sendEmailJsTemplate({
        subject: i18n.language === 'ar' ? 'طلب حجز جديد' : 'New booking request',
        request_type: i18n.language === 'ar' ? 'طلب حجز' : 'Booking request',
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        reply_to: formData.email,
        message,
        event_type: eventLabel ? t(eventLabel) : formData.eventType,
        event_date: formData.eventDate,
        guests: formData.guests,
        selected_package: packageLabel ? t(packageLabel) : formData.package,
        notes: formData.notes,
        source_page: '/booking',
      });

      toast.success(content.emailSuccess);
      resetForm();
    } catch {
      toast.error(content.emailError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSend = () => {
    const eventLabel = eventTypes.find((type) => type.value === formData.eventType)?.label;
    const packageLabel = packages.find((pkg) => pkg.value === formData.package)?.label;
    const message = [
      i18n.language === 'ar' ? 'طلب حجز جديد' : 'New booking request',
      `${i18n.language === 'ar' ? 'الاسم' : 'Name'}: ${formData.name}`,
      `${i18n.language === 'ar' ? 'الجوال' : 'Phone'}: ${formData.phone}`,
      `${i18n.language === 'ar' ? 'الإيميل' : 'Email'}: ${formData.email || '-'}`,
      `${i18n.language === 'ar' ? 'نوع المناسبة' : 'Event type'}: ${eventLabel ? t(eventLabel) : formData.eventType}`,
      `${i18n.language === 'ar' ? 'تاريخ المناسبة' : 'Event date'}: ${formData.eventDate}`,
      `${i18n.language === 'ar' ? 'عدد الضيوف' : 'Guests'}: ${formData.guests}`,
      `${i18n.language === 'ar' ? 'الباقة' : 'Package'}: ${packageLabel ? t(packageLabel) : formData.package}`,
      `${i18n.language === 'ar' ? 'الملاحظات' : 'Notes'}: ${formData.notes || '-'}`,
    ].join('\n');

    window.open(
      `https://wa.me/${MENU_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground
          videoSrc={heroVideo.src}
          posterSrc={heroVideo.posterSrc}
          overlayOpacity={0.82}
        />
        <div className="relative z-10 px-4 pt-16 text-center sm:pt-20">
          <Sparkles className="mx-auto text-yellow-400 mb-4" size={48} />
          <h1 className="text-4xl md:text-6xl font-bold gold-text mb-4">
            {t('booking.page.title')}
          </h1>
          <p className="text-white/70 text-lg">{t('booking.page.subtitle')}</p>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <User className="text-yellow-400" size={24} />
                {content.personalInfo}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 mb-2">{t('booking.form.name')} *</label>
                  <div className="relative">
                    <User className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pr-12 pl-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                      placeholder={content.namePlaceholder}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/80 mb-2">{t('booking.form.phone')} *</label>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full pr-12 pl-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                      placeholder="05xxxxxxxx"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-white/80 mb-2">{t('booking.form.email')}</label>
                  <div className="relative">
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pr-12 pl-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Calendar className="text-yellow-400" size={24} />
                {content.eventDetails}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 mb-2">{t('booking.form.eventType')} *</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-yellow-400 focus:outline-none transition-colors appearance-none"
                  >
                    <option value="" className="bg-[#1A1A1A]">{content.eventTypePlaceholder}</option>
                    {eventTypes.map((type) => (
                      <option key={type.value} value={type.value} className="bg-[#1A1A1A]">
                        {t(type.label)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-white/80 mb-2">{t('booking.form.eventDate')} *</label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-yellow-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">{t('booking.form.guests')} *</label>
                  <div className="relative">
                    <Users className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full pr-12 pl-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                      placeholder={content.guestsPlaceholder}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/80 mb-2">{t('booking.form.package')} *</label>
                  <select
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-yellow-400 focus:outline-none transition-colors appearance-none"
                  >
                    <option value="" className="bg-[#1A1A1A]">{content.packagePlaceholder}</option>
                    {packages.map((pkg) => (
                      <option key={pkg.value} value={pkg.value} className="bg-[#1A1A1A]">
                        {t(pkg.label)} - {pkg.price} {t('common.sar')}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="text-yellow-400" size={24} />
                {content.additionalNotes}
              </h2>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors resize-none"
                placeholder={content.notesPlaceholder}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full py-4 border border-yellow-400/30 bg-yellow-400/10 text-yellow-100 rounded-xl font-semibold text-lg hover:border-yellow-400/50 hover:bg-yellow-400/15 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                {content.sendByWhatsApp}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-xl font-semibold text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#1A1A1A] border-t-transparent rounded-full animate-spin" />
                    {content.submitting}
                  </>
                ) : (
                  <>
                    <Mail size={20} />
                    {content.sendByEmail}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      <PageConversionSection content={content.conversion as typeof pageConversionThemes.booking} className="bg-[#101010]" />

      <section className="bg-[#0D0D0D] py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.infoCards.map((item) => (
              <div key={item.title} className="p-6 bg-white/5 rounded-xl text-center">
                <item.icon className="mx-auto text-yellow-400 mb-3" size={32} />
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#050505] py-16 sm:py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text mb-4">{content.locationTitle}</h2>
            <p className="text-white/60 text-lg">{content.locationDescription}</p>
          </div>
          <div className="w-full h-[400px] sm:h-[500px] rounded-[24px] overflow-hidden border border-[#D4AF37]/20 shadow-[0_20px_50px_rgba(212,175,55,0.08)] relative group">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-[24px] shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] pointer-events-none z-10" />
            
            <iframe 
              src="https://maps.google.com/maps?q=قصر%20طيبة%20للاحتفالات%20والمناسبات،%20جدة&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%" 
              height="100%" 
              style={{ 
                border: 0, 
                filter: 'invert(100%) hue-rotate(180deg) brightness(85%) contrast(110%) sepia(20%)'
              }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
            />
            
            {/* Elegant overlay gradient to blend edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 pointer-events-none z-10" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-transparent opacity-50 pointer-events-none z-10" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
