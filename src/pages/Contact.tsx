import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Navigation,
} from 'lucide-react';
import { toast } from 'sonner';
import PageConversionSection from '../components/PageConversionSection';
import { pageConversionThemes } from '../data/pageConversionThemes';
import { pickLocalized } from '../lib/locale';
import VideoBackground from '../components/VideoBackground';
import { mediaVideos } from '../data/mediaLibrary';
import { localizeMediaVideos } from '../lib/mediaLocale';
import { isEmailJsConfigured, sendEmailJsTemplate } from '../lib/emailjs';
import { MENU_WHATSAPP_NUMBER } from '../lib/menuWhatsApp';

const Contact = () => {
  const { t, i18n } = useTranslation();
  const localizedVideos = localizeMediaVideos(mediaVideos, i18n.language);
  const heroVideo = localizedVideos[5] ?? localizedVideos[0];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const content = pickLocalized(i18n.language, {
    ar: {
      form: {
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        phone: 'رقم الجوال',
        message: 'اكتب رسالتك أو استفسارك',
        submit: 'إرسال الرسالة',
        success: 'تم إرسال رسالتك بنجاح، وسنتواصل معك قريباً.',
        sendByWhatsApp: 'إرسال على واتساب',
        sendByEmail: 'إرسال بالإيميل',
        emailConfigError: 'أضف VITE_EMAILJS_PUBLIC_KEY أولاً لتفعيل الإرسال بالإيميل.',
        emailError: 'تعذر إرسال الرسالة بالإيميل حالياً.',
      },
      mapAddress: 'جدة - حي طيبة - طريق الحرمين',
      mapButton: 'فتح في خرائط Google',
      conversion: pageConversionThemes.contact,
    },
    en: {
      form: {
        name: 'Full Name',
        email: 'Email Address',
        phone: 'Phone Number',
        message: 'Tell us about your event or inquiry',
        submit: 'Send Message',
        success: 'Your message has been sent successfully. We will contact you soon.',
        sendByWhatsApp: 'Send via WhatsApp',
        sendByEmail: 'Send by email',
        emailConfigError: 'Add VITE_EMAILJS_PUBLIC_KEY first to enable email sending.',
        emailError: 'Failed to send the message by email.',
      },
      mapAddress: 'Jeddah - Taibah District - Haramain Road',
      mapButton: 'Open in Google Maps',
      conversion: {
        tone: 'sky',
        eyebrow: 'Communication Starts the Journey',
        title: 'Every contact channel is designed to bring you closer to a confident booking decision',
        description:
          'Some clients prefer a quick call while others prefer a detailed message, so we offer more than one way to start the conversation comfortably.',
        assuranceTitle: 'How do we make communication more effective?',
        summary:
          'We work to make every first message useful by answering what we can immediately and directing you to the right next step.',
        stepsTitle: 'How are inquiries handled?',
        ctaTitle: 'Choose the contact method that suits you and let us handle the rest',
        ctaDescription:
          'Whether you are asking, comparing, or ready to move forward, our team will help clarify the picture and guide you ahead.',
        highlights: [
          { title: 'Clear and flexible channels', description: 'Call, message, or email, whatever feels easiest for you.' },
          { title: 'Practical answers', description: 'We try to turn every inquiry into a helpful next step rather than a vague reply.' },
          { title: 'Smooth transition to booking', description: 'After contact, it becomes easier to arrange a visit, discuss a package, or continue the booking.' },
        ],
        assurances: [
          'Clear first-level information that helps clients understand the available options quickly.',
          'Directing each client to the right next step based on the inquiry itself.',
          'A polished tone of communication from the first message onward.',
        ],
        steps: [
          { label: '01', title: 'Send your inquiry', description: 'Share your question or event need through the channel that suits you best.' },
          { label: '02', title: 'Clarify the requirement', description: 'We determine whether you need a quote, a venue visit, or a direct answer.' },
          { label: '03', title: 'Move forward smoothly', description: 'If the venue fits your needs, we guide you into the next booking steps.' },
        ],
        primaryAction: { label: 'Message Us Now', href: '/contact' },
        secondaryAction: { label: 'Start a Booking Request', href: '/booking' },
      },
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!isEmailJsConfigured()) {
        toast.error(content.form.emailConfigError);
        return;
      }

      const message = [
        i18n.language === 'ar' ? 'رسالة جديدة من صفحة التواصل' : 'New contact message',
        `${i18n.language === 'ar' ? 'الاسم' : 'Name'}: ${formData.name}`,
        `${i18n.language === 'ar' ? 'الإيميل' : 'Email'}: ${formData.email || '-'}`,
        `${i18n.language === 'ar' ? 'الجوال' : 'Phone'}: ${formData.phone || '-'}`,
        `${i18n.language === 'ar' ? 'الرسالة' : 'Message'}: ${formData.message}`,
      ].join('\n');

      await sendEmailJsTemplate({
        subject: i18n.language === 'ar' ? 'رسالة جديدة من صفحة التواصل' : 'New contact message',
        request_type: i18n.language === 'ar' ? 'تواصل مباشر' : 'Contact inquiry',
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        reply_to: formData.email,
        message,
        notes: formData.message,
        source_page: '/contact',
      });

      toast.success(content.form.success);
      resetForm();
    } catch {
      toast.error(content.form.emailError);
    }
  };

  const handleWhatsAppSend = () => {
    const message = [
      i18n.language === 'ar' ? 'رسالة جديدة من صفحة التواصل' : 'New contact message',
      `${i18n.language === 'ar' ? 'الاسم' : 'Name'}: ${formData.name}`,
      `${i18n.language === 'ar' ? 'الإيميل' : 'Email'}: ${formData.email || '-'}`,
      `${i18n.language === 'ar' ? 'الجوال' : 'Phone'}: ${formData.phone || '-'}`,
      `${i18n.language === 'ar' ? 'الرسالة' : 'Message'}: ${formData.message}`,
    ].join('\n');

    window.open(
      `https://wa.me/${MENU_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'contact.address.title',
      value: 'contact.address.value',
      action: null,
    },
    {
      icon: Phone,
      title: 'contact.phone.title',
      value: 'contact.phone.value',
      action: 'tel:0553335623',
    },
    {
      icon: Mail,
      title: 'contact.email.title',
      value: 'contact.email.value',
      action: 'mailto:info@qasrtayiba.com',
    },
    {
      icon: Clock,
      title: 'contact.hours.title',
      value: 'contact.hours.value',
      action: null,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden sm:min-h-screen">
        <VideoBackground
          videoSrc={heroVideo.src}
          posterSrc={heroVideo.posterSrc}
          overlayOpacity={0.82}
        />
        <div className="relative z-10 px-4 pt-16 text-center sm:pt-20">
          <h1 className="text-4xl md:text-6xl font-bold gold-text mb-4">
            {t('contact.page.title')}
          </h1>
          <p className="text-white/70 text-lg">{t('contact.page.subtitle')}</p>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold gold-text mb-8">
                {t('contact.info.title')}
              </h2>

              <div className="space-y-6 mb-10">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-yellow-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{t(item.title)}</h3>
                      {item.action ? (
                        <a href={item.action} className="text-white/60 hover:text-yellow-400 transition-colors">
                          {t(item.value)}
                        </a>
                      ) : (
                        <p className="text-white/60">{t(item.value)}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">{t('footer.follow')}</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, href: 'https://instagram.com/thebes_palace' },
                    { icon: Twitter, href: 'https://twitter.com/thebes_palace' },
                    { icon: Facebook, href: 'https://facebook.com/thebes_palace' },
                    { icon: Youtube, href: 'https://youtube.com/thebes_palace' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all"
                    >
                      <social.icon size={22} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">{t('contact.form.title')}</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={content.form.name}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={content.form.email}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={content.form.phone}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={content.form.message}
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-yellow-400 focus:outline-none transition-colors resize-none"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="w-full py-3 border border-yellow-400/30 bg-yellow-400/10 text-yellow-100 rounded-xl font-semibold hover:border-yellow-400/50 hover:bg-yellow-400/15 transition-all flex items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    {content.form.sendByWhatsApp}
                  </button>
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1A1A1A] rounded-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    {content.form.sendByEmail}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <PageConversionSection content={content.conversion as typeof pageConversionThemes.contact} className="bg-[#101010]" />

      <section className="bg-[#0D0D0D] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold gold-text mb-6 text-center">
            {t('contact.map.title')}
          </h2>
          <div className="aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <Navigation className="mx-auto text-yellow-400 mb-4" size={64} />
              <p className="text-white/60 mb-4">{content.mapAddress}</p>
              <a
                href="https://maps.google.com/?q=21.5433,39.1728"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500 text-[#1A1A1A] rounded-full font-semibold hover:bg-yellow-400 transition-colors"
              >
                <MapPin size={18} />
                {content.mapButton}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
