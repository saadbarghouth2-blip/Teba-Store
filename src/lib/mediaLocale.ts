import {
  mediaImages,
  mediaVideos,
  type MediaImage,
  type MediaImageCategory,
  type MediaVideo,
  type MediaVideoCategory,
} from '../data/mediaLibrary';
import { getLocale } from './locale';

export type LocalizedMediaImage = MediaImage & {
  categoryLabel: string;
};

const imageIndexById = new Map(mediaImages.map((image, index) => [image.id, index]));
const videoIndexById = new Map(mediaVideos.map((video, index) => [video.id, index]));

const toSequence = (index: number) => String(index + 1).padStart(2, '0');

const imageCategoryLabels: Record<'ar' | 'en', Record<MediaImageCategory, string>> = {
  ar: {
    exterior: 'الواجهة',
    women: 'قسم السيدات',
    men: 'قسم الرجال',
    decor: 'الديكور',
    dining: 'الضيافة',
    details: 'التفاصيل',
    preview: 'البروموهات',
  },
  en: {
    exterior: 'Exterior',
    women: "Women's Section",
    men: "Men's Section",
    decor: 'Decor',
    dining: 'Hospitality',
    details: 'Details',
    preview: 'Preview',
  },
};

const curatedImageEnglish: Record<string, { title: string; subtitle: string }> = {
  'palace-exterior': {
    title: 'Royal facade',
    subtitle: "The first impression starts at the entrance and immediately reflects the venue's refined identity.",
  },
  'gallery-1': {
    title: "Elegant women's hall atmosphere",
    subtitle: 'A polished visual scene where lighting and layout elevate every corner of the hall.',
  },
  'gallery-2': {
    title: 'Strong hosting presence',
    subtitle: 'A spacious reception scene shaped around Saudi hospitality with a formal, high-end tone.',
  },
  'gallery-3': {
    title: 'Decor language',
    subtitle: 'A visual composition that adds depth and value to the event through layered styling details.',
  },
  'gallery-4': {
    title: 'Thoughtfully styled buffet',
    subtitle: 'Presentation and quality work together here so hospitality feels like part of the experience itself.',
  },
  'gallery-5': {
    title: 'Stage and celebration touches',
    subtitle: 'A visual zone designed for memorable presentation, photography, and special-event energy.',
  },
  'gallery-6': {
    title: 'Hospitality details',
    subtitle: 'Desserts and finishing touches complete the visual identity of a refined celebration.',
  },
  'womens-hall': {
    title: "Women's hall",
    subtitle: 'Spacious, elegant, and balanced between softness and luxury in every frame.',
  },
  'mens-hall': {
    title: "Men's majlis",
    subtitle: 'A reception environment designed for formal hospitality and large-scale gatherings.',
  },
  'video-thumb-1': {
    title: 'Opening visual',
    subtitle: 'A preview frame that introduces the venue atmosphere before the visitor enters the full experience.',
  },
  'video-thumb-2': {
    title: "Women's section preview",
    subtitle: 'A composed visual frame focused on lighting, decor, and graceful movement inside the hall.',
  },
  'video-thumb-3': {
    title: "Men's section preview",
    subtitle: 'A stronger frame built around scale, arrival presence, and the majlis atmosphere.',
  },
  'video-thumb-4': {
    title: 'Hospitality preview',
    subtitle: 'A closer look at service presentation and the standard of hospitality inside the venue experience.',
  },
};

const genericImageTitleTemplatesEn: Record<MediaImageCategory, string> = {
  exterior: 'Exterior panoramic frame',
  women: "Women's hall scene",
  men: "Men's hall scene",
  decor: 'Decor composition',
  dining: 'Hospitality and dining detail',
  details: 'Fine design detail',
  preview: 'Promotional still',
};

const genericImageSubtitleTemplatesEn: Record<MediaImageCategory, string> = {
  exterior: 'A visual record of the venue exterior and the wider arrival atmosphere with a refined presentation.',
  women: "A frame that highlights the women's hall layout, lighting, and preparation style.",
  men: 'A scene that documents the majlis atmosphere, guest hosting, and the formal reception tone.',
  decor: 'Decor details that add layered visual depth and strengthen the event atmosphere.',
  dining: 'A frame focused on buffet presentation and hospitality as a core part of the guest journey.',
  details: 'Smaller design moments that help complete the full visual identity of the event.',
  preview: 'A supporting frame used to introduce the wider media experience before deeper browsing.',
};

const featuredVideoEnglish: Record<string, { title: string; subtitle: string; badge: string }> = {
  'video-1': {
    title: 'Main venue film',
    subtitle: 'A lead visual reel that introduces the venue atmosphere and gives a stronger first impression before visiting.',
    badge: 'Hero Reel',
  },
  'video-2': {
    title: "Women's section",
    subtitle: "Movement, lighting, and a softer event tone that reveal the women's hall with elegance.",
    badge: 'Women Hall',
  },
  'video-3': {
    title: "Men's section",
    subtitle: "A stronger reception mood with visual scale and hosting presence inside the men's area.",
    badge: 'Men Hall',
  },
  'video-4': {
    title: 'Hospitality and service',
    subtitle: 'Service details become part of the visual story here, reinforcing the full event experience.',
    badge: 'Hospitality',
  },
};

const genericVideoTitleTemplatesEn: Record<MediaVideoCategory, string> = {
  ceremony: 'Venue cinematic reel',
  women: "Women's section video",
  men: "Men's section video",
  hospitality: 'Hospitality video',
};

const genericVideoSubtitleTemplatesEn: Record<MediaVideoCategory, string> = {
  ceremony: 'A moving scene that presents the venue atmosphere, scale, and visual rhythm in a more immersive way.',
  women: "A visual clip focused on lighting, decor, and movement inside the women's hall.",
  men: 'A moving frame that documents the majlis experience, hosting setup, and arrival flow.',
  hospitality: 'A service-focused clip that highlights hospitality presentation as part of the overall event quality.',
};

const genericVideoBadgeTemplatesEn: Record<MediaVideoCategory, string> = {
  ceremony: 'Venue Reel',
  women: 'Women Motion',
  men: 'Men Motion',
  hospitality: 'Hospitality Motion',
};

const localizedSiteMediaStats = {
  ar: [
    { value: `${mediaImages.length}`, label: 'صورة داخل المكتبة الشاملة' },
    { value: `${mediaVideos.length}`, label: 'فيديو متاح للعرض' },
    { value: `${mediaImages.length + mediaVideos.length}`, label: 'أصل بصري يملأ التجربة' },
  ],
  en: [
    { value: `${mediaImages.length}`, label: 'Images in the full library' },
    { value: `${mediaVideos.length}`, label: 'Videos ready to display' },
    { value: `${mediaImages.length + mediaVideos.length}`, label: 'Visual assets across the experience' },
  ],
};

const getImageCategoryLabel = (category: MediaImageCategory, language?: string) =>
  imageCategoryLabels[getLocale(language)][category];

export const localizeMediaImage = (image: MediaImage, language?: string): LocalizedMediaImage => {
  const locale = getLocale(language);
  const index = imageIndexById.get(image.id) ?? 0;

  if (locale === 'ar') {
    return {
      ...image,
      categoryLabel: getImageCategoryLabel(image.category, language),
    };
  }

  const curated = curatedImageEnglish[image.id];

  return {
    ...image,
    title: curated?.title ?? `${genericImageTitleTemplatesEn[image.category]} ${toSequence(index)}`,
    subtitle: curated?.subtitle ?? genericImageSubtitleTemplatesEn[image.category],
    categoryLabel: getImageCategoryLabel(image.category, language),
  };
};

export const localizeMediaVideo = (video: MediaVideo, language?: string): MediaVideo => {
  const locale = getLocale(language);
  const index = videoIndexById.get(video.id) ?? 0;

  if (locale === 'ar') {
    return video;
  }

  const featured = featuredVideoEnglish[video.id];

  return {
    ...video,
    title: featured?.title ?? `${genericVideoTitleTemplatesEn[video.category]} ${toSequence(index)}`,
    subtitle: featured?.subtitle ?? genericVideoSubtitleTemplatesEn[video.category],
    badge: featured?.badge ?? `${genericVideoBadgeTemplatesEn[video.category]} ${toSequence(index)}`,
  };
};

export const localizeMediaImages = (items: MediaImage[], language?: string) =>
  items.map((image) => localizeMediaImage(image, language));

export const localizeMediaVideos = (items: MediaVideo[], language?: string) =>
  items.map((video) => localizeMediaVideo(video, language));

export const getLocalizedSiteMediaStats = (language?: string) =>
  localizedSiteMediaStats[getLocale(language)];
