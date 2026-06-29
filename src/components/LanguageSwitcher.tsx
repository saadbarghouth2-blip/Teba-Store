import { useTranslation } from 'react-i18next';
import { isEnglishLanguage } from '../lib/locale';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = isEnglishLanguage(i18n.language) ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.body.classList.toggle('ltr', newLang === 'en');
  };

  return (
    <div className="lang-switcher">
      <button className="lang-btn" onClick={toggleLanguage}>
        {isEnglishLanguage(i18n.language) ? 'العربية' : 'English'}
      </button>
    </div>
  );
};

export default LanguageSwitcher;
