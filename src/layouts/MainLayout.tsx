import { useEffect, useState, type CSSProperties } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SiteWideMediaReel from '../components/SiteWideMediaReel';
import PageBackground from '../components/PageBackground';
import { getPageBackgroundTheme } from '../data/pageBackgroundThemes';
import { isConstrainedDevice } from '../lib/performance';

const MainLayout = () => {
  const { pathname } = useLocation();
  const theme = getPageBackgroundTheme(pathname);
  const [mediaReelPath, setMediaReelPath] = useState<string | null>(null);

  const pageBackgroundStyle = {
    '--page-background-base': `url('${theme.base}')`,
    '--page-section-image-primary': `url('${theme.sectionPrimary}')`,
    '--page-section-image-secondary': `url('${theme.sectionSecondary}')`,
    '--page-layer-left': `url('${theme.layers[0]}')`,
    '--page-layer-right': `url('${theme.layers[1]}')`,
    '--page-layer-bottom': `url('${theme.layers[2]}')`,
  } as CSSProperties;

  useEffect(() => {
    if (isConstrainedDevice()) return;

    let timeoutId: number | undefined;
    let idleId: number | undefined;
    const enableMediaReel = () => setMediaReelPath(pathname);

    if ('requestIdleCallback' in globalThis) {
      idleId = globalThis.requestIdleCallback(enableMediaReel, { timeout: 1200 });
    } else {
      timeoutId = setTimeout(enableMediaReel, 900);
    }

    return () => {
      if (typeof idleId === 'number' && 'cancelIdleCallback' in globalThis) {
        globalThis.cancelIdleCallback(idleId);
      }
      if (typeof timeoutId === 'number') {
        clearTimeout(timeoutId);
      }
    };
  }, [pathname]);

  const showMediaReel = mediaReelPath === pathname;

  return (
    <div
      className="min-h-screen bg-transparent flex flex-col relative overflow-hidden"
      style={pageBackgroundStyle}
    >
      <PageBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-[100px] sm:pt-[110px] lg:pt-[110px]">
          <Outlet />
        </main>
        {showMediaReel && <SiteWideMediaReel />}
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
