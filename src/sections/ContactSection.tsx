import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Twitter } from 'lucide-react';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;

    if (!section || !card) return;

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1,
      },
    });

    scrollTl
      .fromTo(
        card,
        { y: '100vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none', duration: 0.3 }
      )
      .to(card, {
        y: '-50vh',
        opacity: 0,
        ease: 'none',
        duration: 0.3,
      });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('contact.form.success'));
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-container z-[90]"
    >
      <GlassCard ref={cardRef} className="max-w-6xl mx-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-white/70 text-lg">{t('contact.subtitle')}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.address')}
                  </h4>
                  <p className="text-white/70 text-sm">
                    {t('contact.address.value')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.phone')}
                  </h4>
                  <p className="text-white/70 text-sm">0553335623</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.email')}
                  </h4>
                  <p className="text-white/70 text-sm">info@qasrtayiba.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.hours')}
                  </h4>
                  <p className="text-white/70 text-sm">
                    {t('contact.hours.value')}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">
                {t('footer.follow')}
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/thebes_palace"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center hover:bg-yellow-500/40 transition-colors"
                >
                  <Instagram className="text-yellow-400" size={24} />
                </a>
                <a
                  href="https://twitter.com/thebes_palace"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center hover:bg-yellow-500/40 transition-colors"
                >
                  <Twitter className="text-yellow-400" size={24} />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('contact.form.name')}
                className="form-input"
                required
              />
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t('contact.form.phone')}
                className="form-input"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('contact.form.email')}
                className="form-input"
              />
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t('contact.form.message')}
                className="form-input min-h-[120px] resize-none"
                rows={4}
              />
            </div>
            <button
              type="submit"
              className="gold-btn w-full flex items-center justify-center gap-2"
            >
              <Send size={18} />
              {t('contact.form.submit')}
            </button>
          </form>
        </div>
      </GlassCard>
    </section>
  );
};

export default ContactSection;
