import { useTranslation } from 'react-i18next';
import { Instagram, Twitter, Phone, MapPin } from 'lucide-react';

const FooterSection = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-[100] bg-[#0D0D0D] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold gold-text mb-4">
              {t('hero.title')}
            </h3>
            <p className="text-white/60 text-sm">
              {t('hero.subtitle')}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              {t('contact.title')}
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={16} className="text-yellow-400" />
                <span>{t('contact.address.value')}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Phone size={16} className="text-yellow-400" />
                <span>0553335623</span>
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
                className="text-white/60 hover:text-yellow-400 transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://twitter.com/thebes_palace"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-yellow-400 transition-colors"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {currentYear} {t('hero.title')}. {t('footer.rights')}.
            </p>
            <div className="flex gap-6">
              <a
                href="#home"
                className="text-white/40 hover:text-yellow-400 text-sm transition-colors"
              >
                {t('nav.home')}
              </a>
              <a
                href="#about"
                className="text-white/40 hover:text-yellow-400 text-sm transition-colors"
              >
                {t('nav.about')}
              </a>
              <a
                href="#contact"
                className="text-white/40 hover:text-yellow-400 text-sm transition-colors"
              >
                {t('nav.contact')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
