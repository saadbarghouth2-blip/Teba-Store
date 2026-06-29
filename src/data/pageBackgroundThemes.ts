export type PageBackgroundTheme = {
  base: string;
  sectionPrimary: string;
  sectionSecondary: string;
  layers: [string, string, string];
};

const defaultTheme: PageBackgroundTheme = {
  base: '/images/palace-exterior.jpg',
  sectionPrimary: '/images/gallery-2.jpg',
  sectionSecondary: '/images/gallery-4.jpg',
  layers: ['/images/mens-hall.jpg', '/images/womens-hall.jpg', '/images/gallery-1.jpg'],
};

const pageBackgroundThemes: Record<string, PageBackgroundTheme> = {
  '/': {
    base: '/images/palace-exterior.jpg',
    sectionPrimary: '/images/gallery-2.jpg',
    sectionSecondary: '/images/gallery-4.jpg',
    layers: ['/images/mens-hall.jpg', '/images/womens-hall.jpg', '/images/gallery-1.jpg'],
  },
  '/about': {
    base: '/images/gallery-1.jpg',
    sectionPrimary: '/images/gallery-3.jpg',
    sectionSecondary: '/images/video-thumb-1.jpg',
    layers: ['/images/palace-exterior.jpg', '/images/gallery-6.jpg', '/images/gallery-5.jpg'],
  },
  '/services': {
    base: '/images/gallery-4.jpg',
    sectionPrimary: '/images/gallery-5.jpg',
    sectionSecondary: '/images/video-thumb-2.jpg',
    layers: ['/images/gallery-2.jpg', '/images/palace-exterior.jpg', '/images/gallery-6.jpg'],
  },
  '/women': {
    base: '/images/womens-hall.jpg',
    sectionPrimary: '/images/gallery-6.jpg',
    sectionSecondary: '/images/video-thumb-3.jpg',
    layers: ['/images/gallery-5.jpg', '/images/womens-hall.jpg', '/images/gallery-2.jpg'],
  },
  '/men': {
    base: '/images/mens-hall.jpg',
    sectionPrimary: '/images/gallery-5.jpg',
    sectionSecondary: '/images/video-thumb-4.jpg',
    layers: ['/images/gallery-4.jpg', '/images/mens-hall.jpg', '/images/gallery-3.jpg'],
  },
  '/gallery': {
    base: '/images/gallery-6.jpg',
    sectionPrimary: '/images/gallery-1.jpg',
    sectionSecondary: '/images/gallery-3.jpg',
    layers: ['/images/gallery-2.jpg', '/images/gallery-4.jpg', '/images/gallery-5.jpg'],
  },
  '/packages': {
    base: '/images/gallery-5.jpg',
    sectionPrimary: '/images/palace-exterior.jpg',
    sectionSecondary: '/images/gallery-2.jpg',
    layers: ['/images/video-thumb-1.jpg', '/images/gallery-6.jpg', '/images/gallery-4.jpg'],
  },
  '/menu': {
    base: '/images/gallery-3.jpg',
    sectionPrimary: '/images/gallery-1.jpg',
    sectionSecondary: '/images/gallery-6.jpg',
    layers: ['/images/video-thumb-2.jpg', '/images/gallery-5.jpg', '/images/palace-exterior.jpg'],
  },
  '/miller-menu': {
    base: '/images/gallery-4.jpg',
    sectionPrimary: '/images/gallery-6.jpg',
    sectionSecondary: '/images/palace-exterior.jpg',
    layers: ['/images/gallery-3.jpg', '/images/video-thumb-2.jpg', '/images/gallery-1.jpg'],
  },
  '/booking': {
    base: '/images/gallery-2.jpg',
    sectionPrimary: '/images/palace-exterior.jpg',
    sectionSecondary: '/images/gallery-4.jpg',
    layers: ['/images/video-thumb-3.jpg', '/images/gallery-1.jpg', '/images/gallery-6.jpg'],
  },
  '/contact': {
    base: '/images/palace-exterior.jpg',
    sectionPrimary: '/images/video-thumb-4.jpg',
    sectionSecondary: '/images/gallery-5.jpg',
    layers: ['/images/gallery-2.jpg', '/images/gallery-4.jpg', '/images/gallery-1.jpg'],
  },
  '/faq': {
    base: '/images/gallery-4.jpg',
    sectionPrimary: '/images/gallery-6.jpg',
    sectionSecondary: '/images/gallery-2.jpg',
    layers: ['/images/video-thumb-1.jpg', '/images/gallery-3.jpg', '/images/palace-exterior.jpg'],
  },
  '/testimonials': {
    base: '/images/gallery-5.jpg',
    sectionPrimary: '/images/womens-hall.jpg',
    sectionSecondary: '/images/mens-hall.jpg',
    layers: ['/images/gallery-1.jpg', '/images/gallery-6.jpg', '/images/video-thumb-2.jpg'],
  },
};

export const getPageBackgroundTheme = (pathname: string): PageBackgroundTheme => {
  return pageBackgroundThemes[pathname] ?? defaultTheme;
};
