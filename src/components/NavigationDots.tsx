import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface NavigationDotsProps {
  sections: string[];
  activeSection: number;
}

const NavigationDots = ({ sections, activeSection }: NavigationDotsProps) => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsVisible(window.innerWidth > 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToSection = (index: number) => {
    const section = document.getElementById(sections[index]);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="nav-dots">
      {sections.map((section, index) => (
        <div
          key={section}
          className={`nav-dot ${activeSection === index ? 'active' : ''}`}
          data-label={t(`nav.${section}`)}
          onClick={() => scrollToSection(index)}
        />
      ))}
    </div>
  );
};

export default NavigationDots;
