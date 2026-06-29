export type MediaImageCategory =
  | 'exterior'
  | 'women'
  | 'men'
  | 'decor'
  | 'dining'
  | 'details'
  | 'preview';

export type MediaVideoCategory = 'ceremony' | 'women' | 'men' | 'hospitality';

export type MediaImage = {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: MediaImageCategory;
  accent: string;
};

export type MediaVideo = {
  id: string;
  src: string;
  posterSrc: string;
  title: string;
  subtitle: string;
  badge: string;
  category: MediaVideoCategory;
  accent: string;
};

const imageFileNames = [
  'ABDM7233.JPG',
  'ACHQ5387.JPG',
  'AECL7059.JPG',
  'ANJB5485.JPG',
  'AQVP6442.JPG',
  'ARZK1098.JPG',
  'AVXL3528.JPG',
  'AWKL2127.JPG',
  'AXGL9159.JPG',
  'BKQW3870.JPG',
  'BPXX5841.JPG',
  'BTFB5976.JPG',
  'BUGG7847.JPG',
  'CASH9638.JPG',
  'CKIZ8973.JPG',
  'CVIB8430.JPG',
  'DVEO4836.JPG',
  'DYIZ0914.JPG',
  'EOMC5531.JPG',
  'EOUW4243.JPG',
  'EPAL7152.JPG',
  'EPTF4145.JPG',
  'ERKG1984.JPG',
  'EUGJ1316.JPG',
  'FAJL4177.JPG',
  'FDGI0853.JPG',
  'FOLK2327.JPG',
  'GAIA3508.JPG',

  'GGKS5022.JPG',
  'GIDW1192.JPG',
  'GVEJ3192.JPG',
  'GVQV8116.JPG',
  'GXXN6429.JPG',
  'HDQO6183.JPG',
  'HNMD4249.JPG',
  'HVDM6338.JPG',
  'IPMF9395.JPG',
  'ISEQ3602.JPG',
  'ITXT9576.JPG',
  'IZAK9803.JPG',
  'JBCO6370.JPG',
  'JEYD6395.JPG',
  'JFSP2882.JPG',
  'JUFU3012.JPG',
  'JYCV0834.JPG',
  'KALB1219.JPG',
  'KGAW9137.JPG',
  'KRGY2044.JPG',
  'KSUI0840.JPG',
  'LCDM0378.JPG',
  'LPHE1917.JPG',
  'MBPJ2000.JPG',
  'MCAP8742.JPG',
  'MCJX8800.JPG',
  'mens-hall.jpg',
  'MGDF8324.JPG',
  'MGYL6358.JPG',
  'NEPH3880.JPG',
  'NMST7484.JPG',
  'NOTL1939.JPG',
  'NUSS0115.JPG',
  'OAGL0945.JPG',
  'OIAD0020.JPG',
  'palace-exterior.jpg',
  'PMJL6552.JPG',
  'PQVM6909.JPG',
  'QCYX7490.JPG',
  'QIIS4417.JPG',
  'QPXM1360.JPG',
  'RMTJ5653.JPG',
  'RZGX5974.JPG',
  'SBNN6984.JPG',
  'SHAF3542.JPG',
  'SHLS9530.JPG',
  'SOTY4907.JPG',
  'SOWY8387.JPG',
  'SQGH9259.JPG',
  'SRPJ2089.JPG',
  'SRXS0106.JPG',
  'TAZB0770.JPG',
  'TEDW6901.JPG',
  'TGHR2597.JPG',
  'UCUK1111.JPG',
  'UFQY6044.JPG',
  'UQYZ1103.JPG',
  'UVEZ2190.JPG',
  'UYYU0575.JPG',
  'VHKL7823.JPG',

  'VMVV6404.JPG',
  'VQSU2501.JPG',
  'VRTZ3400.JPG',
  'VWMX5021.JPG',
  'WBKS9011.JPG',
  'WKRH4634.JPG',
  'WMXL5018.JPG',
  'womens-hall.jpg',
  'WVIY7108.JPG',
  'WYRI3457.JPG',
  'WYYA1273.JPG',
  'XFHJ8184.JPG',
  'XMTA4759.JPG',
  'XSKY4698.JPG',
  'YLDN3677.JPG',
] as const;

const archiveVideoFileNames = [
  'AUUC6098.MP4',
  'BLLT2330.MP4',
  'BZGV4884.MP4',
  'CAXF7515.MP4',
  'CMEQ2513.MP4',
  'DADC0972.MP4',
  'EGDV9601.MP4',
  'EGPM4889.MP4',
  'EHUO1390.MP4',
  'EINN9337.MP4',
  'GMOE6714.MP4',
  'GNPP6177.MP4',
  'GOGP8967.MP4',
  'GTJC0289.MP4',
  'GUQX6094.MP4',
  'HMKK4654.MP4',
  'HNQS0685.MP4',
  'IDEF9862.MP4',
  'IJDZ2113.MP4',
  'IRPZ8071.MP4',
  'IXMP4670.MP4',
  'JJEA0854.MP4',
  'JPBE2835.MP4',
  'JVGK5402.MP4',
  'KVYC4026.MP4',
  'KZBU0677.MP4',
  'LDFJ9717.MP4',
  'LOGN5924.MP4',
  'MWSE8756.MP4',
  'NEBI4471.MP4',
  'NWCV5479.MP4',
  'OJJO6148.MP4',
  'OLFP3245.MP4',
  'ONQW3274.MP4',
  'PJGL9629.MP4',
  'PJUK1429.MP4',
  'PXXV0055.MP4',
  'QPFU5140.MP4',
  'QXLL0217.MP4',
  'QZYH2720.MP4',
  'RYSI3119.MP4',
  'TDPN7738.MP4',
  'TUKL8054.MP4',
  'TVNC9443.MP4',
  'TZUR4407.MP4',
  'UACC8493.MP4',
  'UPIY7179.MP4',
  'VEJU7022.MP4',
  'VRLM1677.MP4',
  'VTZN3335.MP4',
  'VVYK0104.MP4',
  'WJWS6922.MP4',
  'WXVQ0027.MP4',
  'XLTI1081.MP4',
] as const;

const imageAccentPalette: Record<MediaImageCategory, string> = {
  exterior: 'from-amber-400/35 via-yellow-500/10 to-transparent',
  women: 'from-fuchsia-400/35 via-pink-500/10 to-transparent',
  men: 'from-yellow-400/35 via-orange-500/10 to-transparent',
  decor: 'from-cyan-400/30 via-sky-500/10 to-transparent',
  dining: 'from-orange-400/35 via-amber-500/10 to-transparent',
  details: 'from-rose-400/35 via-pink-500/10 to-transparent',
  preview: 'from-emerald-400/35 via-teal-500/10 to-transparent',
};

const videoAccentPalette: Record<MediaVideoCategory, string> = {
  ceremony: 'from-yellow-500/25 to-transparent',
  women: 'from-pink-500/25 to-transparent',
  men: 'from-amber-500/25 to-transparent',
  hospitality: 'from-emerald-500/25 to-transparent',
};

const curatedImageMeta: Record<
  string,
  Omit<MediaImage, 'id' | 'src'>
> = {
  'palace-exterior.jpg': {
    title: 'الواجهة الملكية',
    subtitle: 'الانطباع الأول يبدأ من المدخل ويكشف مستوى الفخامة منذ اللحظة الأولى.',
    category: 'exterior',
    accent: imageAccentPalette.exterior,
  },
  'womens-hall.jpg': {
    title: 'قاعة السيدات',
    subtitle: 'رحابة وإضاءة وتجربة متكاملة توازن بين النعومة والفخامة في كل لقطة.',
    category: 'women',
    accent: imageAccentPalette.women,
  },
  'mens-hall.jpg': {
    title: 'مجلس الرجال',
    subtitle: 'فخامة استقبال تليق بالمناسبات الرسمية والاحتفالات الكبرى بأسلوب راسخ.',
    category: 'men',
    accent: imageAccentPalette.men,
  },
};

const imageCategoryCycle: MediaImageCategory[] = [
  'exterior',
  'women',
  'men',
  'decor',
  'dining',
  'details',
];

const videoCategoryCycle: MediaVideoCategory[] = [
  'ceremony',
  'women',
  'men',
  'hospitality',
];

const genericImageTitleTemplates: Record<MediaImageCategory, string> = {
  exterior: 'مشهد خارجي بانورامي',
  women: 'لقطة من قسم السيدات',
  men: 'لقطة من قسم الرجال',
  decor: 'مشهد ديكور احتفالي',
  dining: 'تفاصيل ضيافة وتقديم',
  details: 'تفصيلة تصميمية دقيقة',
  preview: 'إطار برومو بصري',
};

const genericImageSubtitleTemplates: Record<MediaImageCategory, string> = {
  exterior: 'توثيق بصري لواجهة المكان والمشهد العام المحيط به بطابع فاخر ومتوازن.',
  women: 'زاوية تبرز تجهيزات السيدات والإضاءة وتوزيع المساحات بطريقة تليق بالمناسبة.',
  men: 'إطار يوثق المجالس والاستقبال وحضور الضيوف داخل مشهد رسمي وفخم.',
  decor: 'تفاصيل ديكورية تمنح الحفل طبقات بصرية وعمقًا في كل زاوية من القاعة.',
  dining: 'لقطة تركز على البوفيه والتقديم والضيافة بوصفها جزءًا أساسيًا من التجربة.',
  details: 'تفاصيل صغيرة لكنها مؤثرة تصنع انطباعًا بصريًا كاملًا ومتكاملًا.',
  preview: 'مشهد تمهيدي يهيئ الزائر لمشاهدة التجربة الكاملة عبر الصور والفيديو.',
};

const genericVideoTitleTemplates: Record<MediaVideoCategory, string> = {
  ceremony: 'جولة سينمائية داخل القصر',
  women: 'فيديو من قسم السيدات',
  men: 'فيديو من قسم الرجال',
  hospitality: 'فيديو الضيافة والتقديم',
};

const genericVideoSubtitleTemplates: Record<MediaVideoCategory, string> = {
  ceremony: 'مقطع يعرض حركة المكان وتفاصيله الكبرى ويمنح الزائر إحساسًا مباشرًا بالتجربة.',
  women: 'مشهد مرئي يبرز الإضاءة والديكور والمرونة البصرية داخل قاعة السيدات.',
  men: 'لقطة متحركة توثق المجلس والاستقبال ومسارات الضيوف داخل القاعة الرجالية.',
  hospitality: 'فيديو يركز على الخدمة والتقديم وحضور الضيافة بوصفها عنصرًا أساسيًا في المشهد.',
};

const genericVideoBadgeTemplates: Record<MediaVideoCategory, string> = {
  ceremony: 'Venue Reel',
  women: 'Women Motion',
  men: 'Men Motion',
  hospitality: 'Hospitality Motion',
};

const featuredVideos: MediaVideo[] = [
  {
    id: 'video-1',
    src: '/videos/video-1.mp4',
    posterSrc: '/images/video-thumb-1.jpg',
    title: 'الفيلم الرئيسي للمكان',
    subtitle: 'مشهد افتتاحي يعطي الإحساس الكامل بالمكان قبل الحضور ويقدم التجربة بصريًا.',
    badge: 'Hero Reel',
    category: 'ceremony',
    accent: videoAccentPalette.ceremony,
  },
  {
    id: 'video-2',
    src: '/videos/video-2.mp4',
    posterSrc: '/images/video-thumb-2.jpg',
    title: 'قسم السيدات',
    subtitle: 'حركة وإضاءة ولمسة احتفالية ناعمة تبرز تفاصيل القاعة النسائية.',
    badge: 'Women Hall',
    category: 'women',
    accent: videoAccentPalette.women,
  },
  {
    id: 'video-3',
    src: '/videos/video-3.mp4',
    posterSrc: '/images/video-thumb-3.jpg',
    title: 'قسم الرجال',
    subtitle: 'هيبة وفخامة واستقبال بصري قوي يعكس قيمة المجلس والحدث.',
    badge: 'Men Hall',
    category: 'men',
    accent: videoAccentPalette.men,
  },
  {
    id: 'video-4',
    src: '/videos/video-4.mp4',
    posterSrc: '/images/video-thumb-4.jpg',
    title: 'الضيافة والتقديم',
    subtitle: 'تفاصيل الخدمة تتحول هنا إلى محتوى حي يكمل الصورة العامة للمناسبة.',
    badge: 'Hospitality',
    category: 'hospitality',
    accent: videoAccentPalette.hospitality,
  },
];

const toAssetId = (fileName: string) =>
  fileName.replace(/\.[^.]+$/, '').toLowerCase();

const toSequence = (index: number) => String(index + 1).padStart(2, '0');

const pickImageCategory = (
  fileName: string,
  index: number
): MediaImageCategory => {
  const normalized = fileName.toLowerCase();

  if (normalized.includes('palace')) return 'exterior';
  if (normalized.includes('women')) return 'women';
  if (normalized.includes('mens') || normalized.includes('men')) return 'men';
  if (normalized.includes('video-thumb')) return 'preview';

  return imageCategoryCycle[index % imageCategoryCycle.length];
};

const pickVideoCategory = (index: number): MediaVideoCategory => {
  return videoCategoryCycle[index % videoCategoryCycle.length];
};

export const mediaImages: MediaImage[] = imageFileNames.map((fileName, index) => {
  const src = `/images/${fileName}`;
  const id = toAssetId(fileName);
  const curated = curatedImageMeta[fileName];

  if (curated) {
    return {
      id,
      src,
      ...curated,
    };
  }

  const category = pickImageCategory(fileName, index);

  return {
    id,
    src,
    title: `${genericImageTitleTemplates[category]} ${toSequence(index)}`,
    subtitle: genericImageSubtitleTemplates[category],
    category,
    accent: imageAccentPalette[category],
  };
});

const posterPool = mediaImages.map((image) => image.src);

const archiveVideos: MediaVideo[] = archiveVideoFileNames.map((fileName, index) => {
  const category = pickVideoCategory(index);

  return {
    id: toAssetId(fileName),
    src: `/images/${fileName}`,
    posterSrc: posterPool[(index * 7) % posterPool.length],
    title: `${genericVideoTitleTemplates[category]} ${toSequence(index)}`,
    subtitle: genericVideoSubtitleTemplates[category],
    badge: `${genericVideoBadgeTemplates[category]} ${toSequence(index)}`,
    category,
    accent: videoAccentPalette[category],
  };
});

export const mediaVideos: MediaVideo[] = [...featuredVideos, ...archiveVideos];

export const siteMediaStats = [
  { value: `${mediaImages.length}`, label: 'صورة داخل المكتبة الشاملة' },
  { value: `${mediaVideos.length}`, label: 'فيديو متاح للعرض' },
  { value: `${mediaImages.length + mediaVideos.length}`, label: 'أصل بصري يملأ التجربة' },
];

export const findMediaImage = (id: string) =>
  mediaImages.find((image) => image.id === id);

export const findMediaVideo = (id: string) =>
  mediaVideos.find((video) => video.id === id);
