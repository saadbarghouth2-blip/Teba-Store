import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'sonner';

// Layouts
import MainLayout from './layouts/MainLayout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import WomenSection from './pages/WomenSection';
import MenSection from './pages/MenSection';
import Gallery from './pages/Gallery';
import Packages from './pages/Packages';
import Menu from './pages/Menu';
import MenuCart from './pages/MenuCart';
import MillerMenu from './pages/MillerMenu';
import MenuBrochure from './pages/MenuBrochure';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Testimonials from './pages/Testimonials';

// Components
import AppErrorBoundary from './components/AppErrorBoundary';
import LoadingScreen from './components/LoadingScreen';
import ScrollToTop from './components/ScrollToTop';
import { isEnglishLanguage } from './lib/locale';

function App() {
  const { i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isEnglish = isEnglishLanguage(i18n.language);
    document.body.classList.toggle('ltr', isEnglish);
    document.documentElement.lang = isEnglish ? 'en' : 'ar';
    document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  }, [i18n.language]);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <BrowserRouter>
      <AppErrorBoundary>
        <ScrollToTop />
        <Toaster position="top-center" richColors />
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="women" element={<WomenSection />} />
            <Route path="men" element={<MenSection />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="packages" element={<Packages />} />
            <Route path="menu" element={<Menu />} />
            <Route path="menu/cart" element={<MenuCart />} />
            <Route path="miller-menu" element={<MillerMenu />} />
            <Route path="menu-brochure" element={<MenuBrochure />} />
            <Route path="booking" element={<Booking />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="testimonials" element={<Testimonials />} />
          </Route>
        </Routes>
      </AppErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
