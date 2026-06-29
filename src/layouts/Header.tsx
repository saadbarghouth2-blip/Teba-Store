import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Languages, Menu, Phone, X } from 'lucide-react';
import { getPageBackgroundTheme } from '../data/pageBackgroundThemes';
import { isEnglishLanguage } from '../lib/locale';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '../components/ui/sheet';

const Header = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleLanguage = () => {
    const newLang = isEnglishLanguage(i18n.language) ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.body.classList.toggle('ltr', newLang === 'en');
  };

  const navLinks = [
    { to: '/', label: 'nav.home' },
    { to: '/about', label: 'nav.about' },
    { to: '/services', label: 'nav.services' },
    { to: '/women', label: 'nav.women' },
    { to: '/men', label: 'nav.men' },
    { to: '/gallery', label: 'nav.gallery' },
    { to: '/packages', label: 'nav.packages' },
    { to: '/menu', label: 'nav.menu' },
    { to: '/booking', label: 'nav.booking' },
    { to: '/contact', label: 'nav.contact' },
  ];

  const isEnglish = isEnglishLanguage(i18n.language);
  const currentTheme = getPageBackgroundTheme(location.pathname);
  const activeLink = navLinks.find((link) => location.pathname === link.to) ?? navLinks[0];
  const languageLabel = isEnglish ? '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' : 'English';
  const mobileMenuSide = isEnglish ? 'left' : 'right';

  const isActive = (path: string) => location.pathname === path;


  return (
    <>
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
          isScrolled ? 'top-2 w-[95%] sm:w-[92%]' : 'top-4 w-[98%] sm:w-[95%]'
        }`}
        style={{
          height: isScrolled ? '54px' : '72px',
          maxWidth: '1440px',
        }}
      >
        {/* Glass Container */}
        <div 
          className={`absolute inset-0 transition-all duration-700 rounded-2xl sm:rounded-full border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
            isScrolled ? 'bg-black/60 backdrop-blur-3xl' : 'bg-black/10 backdrop-blur-2xl'
          }`}
        />

        {/* content container */}
        <div className="h-full w-full mx-auto px-4 sm:px-8 flex items-center justify-between relative z-10">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <img
              src="/images/taibah-logo-mark.png"
              alt={t('hero.title')}
              className="w-auto object-contain transition-all duration-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]"
              style={{
                height: isScrolled ? '24px' : '32px',
              }}
            />
            <div
              className="flex flex-col justify-center transition-all duration-500 overflow-hidden"
              style={{
                width: isScrolled ? '110px' : '180px',
              }}
            >
              <h1 
                className={`${isScrolled ? 'text-base' : 'text-xl'} font-bold text-shimmer whitespace-nowrap leading-tight transition-all duration-500`}
                style={{ fontFamily: "'Cinzel', 'Noto Sans Arabic', serif" }}
              >
                {t('hero.title')}
              </h1>
              <p className={`text-[8px] uppercase tracking-[0.3em] text-white/40 leading-none transition-all duration-500 ${isScrolled ? 'opacity-0 h-0' : 'opacity-100 h-auto mt-1'}`}>
                {t('hero.subtitle')}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.slice(0, 8).map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-2 text-[13px] font-bold transition-all duration-300 tracking-wider ${
                    active ? 'text-yellow-400' : 'text-white/60 hover:text-white'
                  }`}
                  style={{ fontFamily: "'Cinzel', 'Noto Sans Arabic', serif" }}
                >
                  {t(link.label)}
                  {active && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={toggleLanguage}
              className="hidden sm:block text-[12px] font-bold text-white/50 hover:text-yellow-400 transition-colors uppercase tracking-widest"
            >
              {languageLabel}
            </button>

            <a
              href="tel:0553335623"
              className="hidden md:flex items-center gap-2 text-[12px] font-bold text-yellow-500/80 hover:text-yellow-400"
            >
              <Phone size={14} />
              <span>0553335623</span>
            </a>

            <Link
              to="/booking"
              className={`hidden sm:flex items-center justify-center bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-black font-extrabold text-[11px] uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 ${
                isScrolled ? 'h-[32px] px-5 rounded-full' : 'h-[40px] px-7 rounded-full'
              }`}
            >
              {t('nav.booking')}
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex items-center justify-center text-white/80 hover:text-yellow-400 transition-colors lg:hidden p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent
          side={mobileMenuSide}
          showDefaultClose={false}
          className="h-[100dvh] w-full max-w-[320px] border-0 bg-transparent p-0 text-white shadow-2xl lg:hidden"
        >
          <SheetTitle className="sr-only">{t('hero.title')}</SheetTitle>
          <SheetDescription className="sr-only">{t(activeLink.label)}</SheetDescription>

          <div className="flex h-full flex-col relative overflow-hidden bg-black/80 backdrop-blur-3xl">
            <img
              src={currentTheme.base}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-[0.05] blur-md pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90 pointer-events-none" />

            {/* Drawer Header */}
            <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 border-b border-white/5">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex flex-col items-center gap-4"
              >
                <img
                  src="/images/taibah-logo-mark.png"
                  alt={t('hero.title')}
                  className="h-12 w-auto object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.5)] animate-float"
                />
                <p 
                  className="text-2xl font-bold text-shimmer tracking-wider text-center"
                  style={{ fontFamily: "'Cinzel', 'Noto Sans Arabic', serif" }}
                >
                  {t('hero.title')}
                </p>
              </Link>
              <SheetClose asChild>
                <button className="absolute top-6 left-6 flex h-10 w-10 items-center justify-center text-white/40 hover:text-white transition-colors bg-white/5 rounded-full border border-white/10">
                  <X size={20} />
                </button>
              </SheetClose>
            </div>

            {/* Drawer Body (Nav Links) */}
            <div className="relative z-10 flex-1 overflow-y-auto px-6 py-12">
              <nav className="flex flex-col gap-8 items-center">
                {navLinks.map((link, index) => {
                  const active = isActive(link.to);
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex flex-col items-center transition-all duration-500 animate-in fade-in zoom-in-95 fill-mode-both`}
                      style={{ 
                        animationDelay: `${index * 60}ms`,
                        fontFamily: "'Cinzel', 'Noto Sans Arabic', serif"
                      }}
                    >
                      <span className={`text-[18px] sm:text-[20px] font-bold tracking-[0.1em] text-center transition-all duration-300 ${
                        active ? 'text-shimmer scale-105' : 'text-white/40 hover:text-white/80'
                      }`}>
                        {t(link.label)}
                      </span>
                      {active && (
                        <div className="h-[2px] w-12 mt-2 bg-gradient-to-r from-transparent via-yellow-400 to-transparent shadow-[0_0_15px_rgba(250,204,21,0.8)]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer */}
            <div className="relative z-10 px-6 py-8 border-t border-white/5 bg-black/20">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => {
                      toggleLanguage();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-white/50 font-bold text-[12px] uppercase tracking-widest"
                  >
                    <Languages size={16} />
                    <span>{isEnglish ? 'العربية' : 'English'}</span>
                  </button>

                  <a
                    href="tel:0553335623"
                    className="flex items-center gap-2 text-yellow-500/80 font-bold text-[13px]"
                  >
                    <Phone size={16} />
                    <span className="tracking-widest">0553335623</span>
                  </a>
                </div>

                <Link
                  to="/booking"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-12 items-center justify-center bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-black font-extrabold text-[13px] rounded-full uppercase tracking-wider shadow-lg active:scale-95 transition-transform"
                >
                  {t('nav.booking')}
                </Link>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Header;
