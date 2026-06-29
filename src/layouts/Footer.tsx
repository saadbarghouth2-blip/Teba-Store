import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: 'nav.home' },
    { to: '/about', label: 'nav.about' },
    { to: '/services', label: 'nav.services' },
    { to: '/packages', label: 'nav.packages' },
    { to: '/gallery', label: 'nav.gallery' },
    { to: '/booking', label: 'nav.booking' },
    { to: '/contact', label: 'nav.contact' },
    { to: '/faq', label: 'nav.faq' },
  ];

  const services = [
    { to: '/women', label: 'nav.women' },
    { to: '/men', label: 'nav.men' },
    { to: '/menu', label: 'nav.menu' },
    { to: '/testimonials', label: 'nav.testimonials' },
  ];

  return (
    <footer className="bg-[#0D0D0D] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                <span className="text-[#1A1A1A] font-bold text-2xl">ط</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold gold-text">{t('hero.title')}</h2>
                <p className="text-sm text-white/60">{t('hero.subtitle')}</p>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {t('hero.description')}
            </p>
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
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/60 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">{t('footer.quickLinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-yellow-400 transition-colors text-sm">
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">{t('nav.services')}</h3>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-yellow-400 transition-colors text-sm">
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">{t('footer.contact')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">{t('contact.address.value')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-yellow-400 flex-shrink-0" />
                <a href="tel:0553335623" className="text-white/60 hover:text-yellow-400 transition-colors text-sm">
                  0553335623
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-yellow-400 flex-shrink-0" />
                <a href="mailto:info@qasrtayiba.com" className="text-white/60 hover:text-yellow-400 transition-colors text-sm">
                  info@qasrtayiba.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={20} className="text-yellow-400 flex-shrink-0" />
                <span className="text-white/60 text-sm">{t('contact.hours.value')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-right">
              © {currentYear} {t('hero.title')}. {t('footer.rights')}.
            </p>
            <div className="flex gap-6">
              <Link to="/faq" className="text-white/40 hover:text-yellow-400 text-sm transition-colors">
                {t('nav.faq')}
              </Link>
              <Link to="/testimonials" className="text-white/40 hover:text-yellow-400 text-sm transition-colors">
                {t('nav.testimonials')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
