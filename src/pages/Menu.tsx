import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  Apple,
  ArrowUpRight,
  Check,
  Candy,
  ChefHat,
  Croissant,
  CupSoda,
  FileText,
  Flame,
  ImageIcon,
  Leaf,
  Mail,
  Minus,
  MessageCircle,
  Phone,
  Play,
  Plus,
  Salad,
  ScrollText,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { toast } from 'sonner';
import AnimatedSection from '../components/AnimatedSection';
import VideoBackground from '../components/VideoBackground';
import { Dialog, DialogContent } from '../components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../components/ui/sheet';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '../components/ui/drawer';
import { useIsMobile } from '../hooks/use-mobile';
import {
  getLocalizedMenuCatalog,
} from '../data/menuCatalog';
import type {
  ResolvedBuffetPackage as BuffetPackage,
  ResolvedDessertBuffetLevel as DessertBuffetLevel,
  ResolvedMillerBundle as MillerBundle,
  ResolvedMenuItem as MenuItem,
  ResolvedMenuSection as MenuSection,
  ResolvedMillerTray as MillerTray,
} from '../data/menuCatalog';
import { isEnglishLanguage, pickLocalized } from '../lib/locale';
import {
  MENU_WHATSAPP_NUMBER,
  buildMenuOrderMessage,
  countMenuCartItems,
  type OrderCustomerInfo,
} from '../lib/menuWhatsApp';
import { isEmailJsConfigured, sendEmailJsTemplate } from '../lib/emailjs';
import { createEmptyCart, usePersistentMenuCart } from '../lib/menuCartState';
import { cn } from '../lib/utils';

type PreviewAsset = {
  src: string;
  title: string;
  caption?: string;
};

type MenuCopy = {
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  heroPrimary: string;
  heroDessert: string;
  heroBrochure: string;
  heroPdf: string;
  watchVideo: string;
  buffetEyebrow: string;
  buffetTitle: string;
  buffetDescription: string;
  selectedPackage: string;
  packageHighlights: string;
  sectionIdea: string;
  sectionPreview: string;
  sectionChooserTitle: string;
  sectionChooserHint: string;
  featuredItemsTitle: string;
  allItemsTitle: string;
  dessertEyebrow: string;
  dessertTitle: string;
  dessertDescription: string;
  selectedLevel: string;
  dessertSpotlight: string;
  dessertAdded: string;
  dessertBase: string;
  traysEyebrow: string;
  traysTitle: string;
  traysDescription: string;
  filterAll: string;
  filterSweet: string;
  filterSavory: string;
  sweetLabel: string;
  savoryLabel: string;
  priceLabel: string;
  countLabel: string;
  bundlesEyebrow: string;
  bundlesTitle: string;
  bundlesDescription: string;
  includesLabel: string;
  previewsEyebrow: string;
  previewsTitle: string;
  previewsDescription: string;
  brochurePageTitle: string;
  brochurePageDescription: string;
  brochurePageCta: string;
  openPreview: string;
  note: string;
  ctaTitle: string;
  ctaDescription: string;
  bookingLabel: string;
  callLabel: string;
  pdfLabel: string;
  videoPlayback: string;
  navBuffet: string;
  navDessert: string;
  navTrays: string;
  navBundles: string;
  navPreviews: string;
  cart: {
    openLabel: string;
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
    customerInfoTitle: string;
    customerNameLabel: string;
    customerPhoneLabel: string;
    customerEmailLabel: string;
    customerNotesLabel: string;
    customerNamePlaceholder: string;
    customerPhonePlaceholder: string;
    customerEmailPlaceholder: string;
    customerNotesPlaceholder: string;
    clearLabel: string;
    sendLabel: string;
    sendEmailLabel: string;
    buffetSection: string;
    dessertSection: string;
    traysSection: string;
    bundlesSection: string;
    choosePackage: string;
    replacePackage: string;
    chooseDessert: string;
    replaceDessert: string;
    addTray: string;
    addBundle: string;
    selected: string;
    added: string;
    quantity: string;
    remove: string;
    emptyCartError: string;
    missingCustomerError: string;
    missingEmailError: string;
    emailSuccess: string;
    emailConfigError: string;
  };
};

const sectionIcons: Record<string, LucideIcon> = {
  'cold-appetizers': ChefHat,
  salads: Salad,
  pastries: Croissant,
  'hot-meals': UtensilsCrossed,
  desserts: Candy,
  fruit: Apple,
  drinks: CupSoda,
};

const sectionAnchorId = (packageId: BuffetPackage['id'], sectionId: string) =>
  `buffet-${packageId}-${sectionId}`;

const packageAnchorId = (packageId: BuffetPackage['id']) => `buffet-package-${packageId}`;

const getDefaultSectionId = (pkg: BuffetPackage) =>
  pkg.sections.find((section) => section.id === 'hot-meals')?.id ?? pkg.sections[0]?.id ?? '';

const dessertAnchorId = (levelId: DessertBuffetLevel['id']) => `dessert-${levelId}`;

const getFeaturedItems = (section: MenuSection) => section.items.filter((item) => item.featured);

const getRegularItems = (section: MenuSection) => section.items.filter((item) => !item.featured);

const dedupeSpotlightImages = (items: MenuItem[]) => {
  const usedImages = new Set<string>();

  return items.map((item) => {
    if (!item.image) return item;
    if (usedImages.has(item.image)) return { ...item, image: undefined };

    usedImages.add(item.image);
    return item;
  });
};

const getMenuMediaVariant = (src: string) => {
  if (src.includes('/images/menu-items/package-')) return 'portrait-brochure';
  if (src.includes('/images/menu-items/buffet-')) return 'landscape-brochure';
  if (src.includes('/images/menu-items/crops/tray-')) return 'wide-cover';
  return 'cover';
};

const getMenuMediaFrameClassName = (src: string, className?: string) => {
  const variant = getMenuMediaVariant(src);

  return cn(
    'menu-media-frame',
    variant === 'portrait-brochure' && 'menu-card--portrait',
    variant === 'landscape-brochure' && 'menu-card--landscape',
    variant === 'wide-cover' && 'menu-card--wide',
    variant === 'cover' && 'menu-card--landscape',
    className
  );
};

const getMenuMediaImageClassName = (src: string, className?: string) => {
  const variant = getMenuMediaVariant(src);

  return cn(
    'menu-media',
    variant === 'portrait-brochure' || variant === 'landscape-brochure'
      ? 'menu-media--contain'
      : 'menu-media--cover',
    className
  );
};

const SpotlightItemCard = ({
  item,
  onPreview,
}: {
  item: MenuItem;
  onPreview: (asset: PreviewAsset) => void;
}) => {
  const body = (
    <>
      {item.image && (
        <div className="relative h-52 overflow-hidden rounded-[22px]">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
          {item.badge && (
            <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
              {item.badge}
            </div>
          )}
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="text-xl font-semibold text-white">{item.name}</h4>
            {item.description && (
              <p className="mt-2 text-sm leading-7 text-white/68">{item.description}</p>
            )}
          </div>
          {item.image && (
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition group-hover:bg-yellow-400 group-hover:text-[#111111]">
              <ImageIcon size={17} />
            </div>
          )}
        </div>
        {item.tags && item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-yellow-400/18 bg-yellow-400/10 px-3 py-1 text-xs text-yellow-100"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (!item.image) {
    return (
      <div className="menu-item-panel group rounded-[28px] border border-white/10 bg-white/[0.04]">
        {body}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() =>
        onPreview({
          src: item.image!,
          title: item.name,
          caption: item.description,
        })
      }
      className="menu-item-panel group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] text-right"
    >
      {body}
    </button>
  );
};

const CompactItemCard = ({
  item,
  fallbackImage,
  onPreview,
}: {
  item: MenuItem;
  fallbackImage?: string;
  onPreview?: (asset: PreviewAsset) => void;
}) => {
  const displayImage = item.image ?? fallbackImage;

  return (
    <div className="menu-item-pill flex items-start gap-3 rounded-[22px] border border-white/10 bg-black/15 p-3.5 sm:gap-4 sm:p-4">
      {displayImage && (
        <button
          type="button"
          onClick={() =>
            onPreview &&
            onPreview({
              src: displayImage,
              title: item.name,
              caption: item.description,
            })
          }
          className="group relative h-14 w-14 shrink-0 overflow-hidden rounded-[16px] border border-white/10 bg-black/20 sm:h-16 sm:w-16"
          disabled={!onPreview}
        >
          <img
            src={displayImage}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </button>
      )}
      <div className="flex-1">
        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-2">
          <h5 className="text-base font-medium text-white">{item.name}</h5>
          {item.badge && (
            <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/55">
              {item.badge}
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1.5 text-xs leading-6 text-white/55 sm:mt-2 sm:text-sm">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
};

const MenuSectionCard = ({
  section,
  packageId,
  packageName,
  copy,
  isActive,
  onPreview,
}: {
  section: MenuSection;
  packageId: BuffetPackage['id'];
  packageName: string;
  copy: MenuCopy;
  isActive: boolean;
  onPreview: (asset: PreviewAsset) => void;
}) => {
  const Icon = sectionIcons[section.id] ?? ChefHat;
  const featuredItems = dedupeSpotlightImages(getFeaturedItems(section));
  const regularItems = getRegularItems(section);
  const sectionId = sectionAnchorId(packageId, section.id);

  return (
    <article
      id={sectionId}
      data-section-id={section.id}
      data-package-id={packageId}
      className={cn(
        'menu-shell-card scroll-mt-32 rounded-[34px] border bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] px-5 py-5 shadow-[0_32px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl transition-all duration-500 sm:scroll-mt-36 sm:px-6 sm:py-6',
        isActive
          ? 'border-yellow-400/32 shadow-[0_34px_90px_rgba(212,175,55,0.1)]'
          : 'border-yellow-400/20'
      )}
    >
      <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div className="space-y-4">
          {section.coverImage ? (
            <button
              type="button"
              onClick={() =>
                onPreview({
                  src: section.coverImage!,
                  title: section.title,
                  caption: section.summary,
                })
              }
              className="group relative block overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04]"
            >
              <div className="media-sheen absolute inset-0 z-10" />
              <div className={getMenuMediaFrameClassName(section.coverImage, 'rounded-[28px]')}>
                <img
                  src={section.coverImage}
                  alt={section.title}
                  className={getMenuMediaImageClassName(
                    section.coverImage,
                    'transition-transform duration-700 group-hover:scale-[1.01]'
                  )}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 pb-5">
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.22em] text-yellow-300/78">
                    {copy.sectionPreview}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-white">{section.title}</h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur-md transition group-hover:bg-yellow-400 group-hover:text-[#111111]">
                  <ImageIcon size={18} />
                </div>
              </div>
            </button>
          ) : (
            <div className="menu-plain-media flex h-[260px] items-end rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 sm:h-[300px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-yellow-400/10 text-yellow-300">
                <Icon size={28} />
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-xs text-yellow-200">
                <Icon size={15} />
                <span>{copy.sectionIdea}</span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold text-white">{section.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/68 sm:text-base">{section.summary}</p>
            </div>
            <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/72">
              {packageName}
            </div>
          </div>

        </div>
      </div>

      {featuredItems.length > 0 && (
        <div className="mt-6">
          <div className="mb-4 flex items-center gap-2 text-sm text-yellow-300">
            <Star size={15} />
            <span>{copy.featuredItemsTitle}</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredItems.map((item) => (
              <SpotlightItemCard key={item.id} item={item} onPreview={onPreview} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <div className="mb-4 flex items-center gap-2 text-sm text-white/58">
          <Leaf size={15} />
          <span>{copy.allItemsTitle}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {regularItems.map((item) => (
            <CompactItemCard
              key={item.id}
              item={item}
              fallbackImage={undefined}
              onPreview={onPreview}
            />
          ))}
        </div>
      </div>
    </article>
  );
};

const DessertLevelCard = ({
  level,
  levels,
  copy,
  isActive,
  isSelectedInCart,
  onSelect,
  onPreview,
}: {
  level: DessertBuffetLevel;
  levels: DessertBuffetLevel[];
  copy: MenuCopy;
  isActive: boolean;
  isSelectedInCart: boolean;
  onSelect: (level: DessertBuffetLevel) => void;
  onPreview: (asset: PreviewAsset) => void;
}) => {
  const levelIndex = levels.findIndex((item) => item.id === level.id);
  const previousDessertNames =
    levelIndex > 0 ? new Set(levels[levelIndex - 1].items.map((item) => item.name)) : null;
  const spotlightItems = dedupeSpotlightImages(
    level.spotlightIds?.length
    ? level.items.filter((item) => level.spotlightIds?.includes(item.id))
    : level.items.slice(0, 4)
  );
  const deltaItems = previousDessertNames
    ? level.items.filter((item) => !previousDessertNames.has(item.name))
    : spotlightItems;
  const comparisonItems = levelIndex === 0 ? spotlightItems : deltaItems;

  return (
    <article
      id={dessertAnchorId(level.id)}
      data-dessert-id={level.id}
      className={cn(
        'menu-shell-card scroll-mt-32 rounded-[34px] border bg-white/[0.04] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.28)] sm:scroll-mt-36 sm:p-6',
        isActive ? 'border-yellow-400/30' : 'border-white/10'
      )}
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <button
          type="button"
          onClick={() =>
            onPreview({
              src: level.coverImage ?? level.brochureImage,
              title: level.name,
              caption: level.summary,
            })
          }
          className="group relative block overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04]"
        >
          <div className="media-sheen absolute inset-0 z-10" />
          <img
            src={level.coverImage ?? level.brochureImage}
            alt={level.name}
            className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[320px] lg:h-[360px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
        </button>

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-xs text-yellow-200">
            <Flame size={14} />
            <span>{copy.selectedLevel}</span>
          </div>
          <h3 className="mt-4 text-3xl font-semibold text-white">{level.name}</h3>
          <p className="mt-3 text-sm leading-7 text-white/68 sm:text-base">{level.summary}</p>
          <p className="mt-4 rounded-[22px] border border-white/10 bg-black/15 px-4 py-4 text-sm leading-7 text-white/72">
            {level.note}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-white/10 bg-black/15 px-4 py-2 text-sm text-white/72">
              {levelIndex === 0 ? copy.dessertBase : copy.dessertAdded}
            </div>
            {isSelectedInCart && (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                <Check size={15} />
                <span>{copy.cart.selected}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(level)}
            className={cn(
              'mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all',
              isSelectedInCart
                ? 'border border-yellow-400/30 bg-yellow-400/10 text-yellow-200 hover:border-yellow-400/50'
                : 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#111111] hover:from-yellow-400 hover:to-yellow-500'
            )}
          >
            {isSelectedInCart ? <Check size={16} /> : <Candy size={16} />}
            <span>{isSelectedInCart ? copy.cart.replaceDessert : copy.cart.chooseDessert}</span>
          </button>
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2 text-sm text-yellow-300">
          <Star size={15} />
          <span>{copy.dessertSpotlight}</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {spotlightItems.map((item) => (
            <SpotlightItemCard key={item.id} item={item} onPreview={onPreview} />
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-[28px] border border-white/10 bg-black/15 p-5">
        <div className="mb-4 flex items-center gap-2 text-sm text-white/66">
          <Leaf size={15} />
          <span>{levelIndex === 0 ? copy.dessertBase : copy.dessertAdded}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {comparisonItems.map((item) => (
            <span
              key={item.id}
              className="rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-100"
            >
              {item.name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2 text-sm text-white/58">
          <ScrollText size={15} />
          <span>{copy.allItemsTitle}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {level.items.map((item) => (
            <CompactItemCard
              key={item.id}
              item={item}
              fallbackImage={level.coverImage}
              onPreview={onPreview}
            />
          ))}
        </div>
      </div>
    </article>
  );
};

const Menu = () => {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();
  const isEnglish = isEnglishLanguage(i18n.language);
  const navigate = useNavigate();
  const menuHeroVideo = { src: '/images/VTZN3335.MP4', posterSrc: '' };
  const { buffetPackages, dessertBuffetLevels, menuPreviewPages, millerBundles, millerTrays } =
    useMemo(() => getLocalizedMenuCatalog(i18n.language), [i18n.language]);


  const [activeBuffetId, setActiveBuffetId] = useState<BuffetPackage['id']>('silver');
  const [activeDessertId, setActiveDessertId] = useState<DessertBuffetLevel['id']>('level-1');
  const [activeSectionId, setActiveSectionId] = useState<string>('hot-meals');
  const [trayFilter, setTrayFilter] = useState<'all' | 'sweet' | 'savory'>('all');
  const [selectedImage, setSelectedImage] = useState<PreviewAsset | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const { cart, setCart, customerInfo, setCustomerInfo } = usePersistentMenuCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const activeBuffet = buffetPackages.find((item) => item.id === activeBuffetId) ?? buffetPackages[0];
  const activeSection =
    activeBuffet.sections.find((section) => section.id === activeSectionId) ?? activeBuffet.sections[0];
  const visibleBuffets = isMobile
    ? [activeBuffet]
    : [activeBuffet, ...buffetPackages.filter((pkg) => pkg.id !== activeBuffet.id)];
  const visibleDessertLevels = isMobile
    ? dessertBuffetLevels.filter((level) => level.id === activeDessertId)
    : dessertBuffetLevels;

  const filteredTrays = useMemo(() => {
    if (trayFilter === 'all') return millerTrays;
    return millerTrays.filter((tray) => tray.category === trayFilter);
  }, [millerTrays, trayFilter]);

  const cartItemCount = useMemo(() => countMenuCartItems(cart), [cart]);
  const selectedTrayCount = useMemo(
    () => cart.trays.reduce((total, item) => total + item.quantity, 0),
    [cart.trays]
  );
  const selectedBundleCount = useMemo(
    () => cart.bundles.reduce((total, item) => total + item.quantity, 0),
    [cart.bundles]
  );

  const content = pickLocalized<MenuCopy>(i18n.language, {
    ar: {
      heroBadge: 'منيو مصمم ليبهر ضيوفك',
      heroTitle: 'منيو يرفع قيمة مناسبتك من أول نظرة',
      heroDescription:
        'استعرض البوفيه والحلى بطريقة مرتبة وجذابة تساعدك تختار بسرعة، وتوضح مستوى الفخامة والضيافة التي تليق بمناسبتك من أول زيارة.',
      heroPrimary: 'ابدأ باختيار البوفيه',
      heroDessert: 'شاهد بوفيه الحلى',
      heroBrochure: 'تصفح المنيو الورقي',
      heroPdf: 'ملف PDF الكامل',
      watchVideo: 'عرض فيديو سريع',
      buffetEyebrow: 'المحور الرئيسي',
      buffetTitle: 'البوفيه الرئيسي',
      buffetDescription:
        'اختر الباقة التي تناسب عدد ضيوفك وميزانية مناسبتك، ثم شاهد كل قسم بتفاصيل وصور أوضح تساعدك على اتخاذ القرار بثقة.',
      selectedPackage: 'الباقة المحددة',
      packageHighlights: 'لماذا هذه الباقة؟',
      sectionIdea: 'فكرة القسم',
      sectionPreview: 'صورة القسم',
      sectionChooserTitle: 'اختَر القسم الذي يلفت ضيوفك',
      sectionChooserHint: 'ابدأ بالقسم الأهم لك، وشاهد تفاصيله وصوره بشكل واضح وسريع بدون تشتت أو زحام في الاختيار.',
      featuredItemsTitle: 'العناصر البارزة داخل هذا القسم',
      allItemsTitle: 'جميع الأصناف داخل هذا القسم',
      dessertEyebrow: 'مقارنة واضحة',
      dessertTitle: 'بوفيه الحلى',
      dessertDescription:
        'قارن بين مستويات الحلى بسهولة، واختر التشكيلة التي تمنح مناسبتك لمسة أفخم وتترك انطباعاً أجمل عند ضيوفك.',
      selectedLevel: 'المستوى المحدد',
      dessertSpotlight: 'أبرز ما يميز هذا المستوى',
      dessertAdded: 'الإضافات الجديدة في هذا المستوى',
      dessertBase: 'العناصر الأساسية',
      traysEyebrow: 'صحون جاهزة',
      traysTitle: 'Miller Sweets',
      traysDescription:
        'استعرض صحون Miller Sweets بصورها الحقيقية مع السعر والعدد بوضوح، لتختار الضيافة الأنسب بشكل أسرع وأسهل.',
      filterAll: 'الكل',
      filterSweet: 'حلو',
      filterSavory: 'موالح',
      sweetLabel: 'حلو',
      savoryLabel: 'مالح',
      priceLabel: 'السعر',
      countLabel: 'العدد',
      navBuffet: 'البوفيه الرئيسي',
      navDessert: 'بوفيه الحلى',
      navTrays: 'صحون ميلر',
      navBundles: 'التجميعات',
      navPreviews: 'البرشور',
      bundlesEyebrow: 'باقات حسب العدد',
      bundlesTitle: 'التجميعات الجاهزة',
      bundlesDescription:
        'إذا كنت تريد قراراً سريعاً وواضحاً، فهذه الباقات الجاهزة تمنحك اختياراً متوازناً حسب عدد الضيوف وبشكل مرتب وسهل.',
      includesLabel: 'تشمل',
      previewsEyebrow: 'البرشور الأصلي',
      previewsTitle: 'مرجع المنيو الورقي',
      previewsDescription:
        'احتفظنا بالصفحات الأصلية كمرجع واضح وسريع، مع عرض أنظف يساعد العميل يراجع المحتوى الورقي براحة وبدون تشتيت.',
      brochurePageTitle: 'المنيو الورقي بالصور',
      brochurePageDescription:
        'صفحة مستقلة تجمع الصفحات الأصلية في عرض مرتب وواضح، مناسبة للعميل الذي يريد مراجعة سريعة وسهلة قبل اتخاذ القرار.',
      brochurePageCta: 'تصفح الصفحة',
      openPreview: 'فتح المعاينة',
      note: 'الأصناف المعروضة هنا مبنية على البرشور الحالي ويمكن تنسيقها حسب الاتفاق النهائي وعدد الضيوف.',
      ctaTitle: 'جاهز تختار المنيو الأنسب لمناسبتك؟',
      ctaDescription:
        'اختر ما يناسب ضيوفك بسهولة، ثم انتقل مباشرة للحجز أو تواصل معنا لنساعدك في تنسيق المنيو المثالي لمناسبتك.',
      bookingLabel: 'احجز الآن',
      callLabel: 'تواصل معنا الآن',
      pdfLabel: 'عرض ملف PDF',
      videoPlayback: 'تشغيل الفيديو',
      cart: {
        openLabel: 'السلة',
        title: 'سلة الطلب',
        description: 'راجع اختياراتك وأضف بياناتك ثم أرسل الطلب مباشرة على واتساب.',
        emptyTitle: 'السلة فارغة',
        emptyDescription: 'اختر الباقة أو الحلى أو الصواني والتجميعات ثم ستظهر هنا بشكل منظم.',
        customerInfoTitle: 'بيانات العميل',
        customerNameLabel: 'الاسم',
        customerPhoneLabel: 'رقم الجوال',
        customerEmailLabel: 'البريد الإلكتروني',
        customerNotesLabel: 'ملاحظات',
        customerNamePlaceholder: 'اكتب اسم العميل',
        customerPhonePlaceholder: '05xxxxxxxx',
        customerEmailPlaceholder: 'example@email.com',
        customerNotesPlaceholder: 'أي ملاحظات إضافية تخص الطلب أو المناسبة',
        clearLabel: 'تفريغ السلة',
        sendLabel: 'إرسال على واتساب',
        sendEmailLabel: 'إرسال بالإيميل',
        buffetSection: 'البوفيه الرئيسي',
        dessertSection: 'بوفيه الحلى',
        traysSection: 'صواني Miller',
        bundlesSection: 'التجميعات الجاهزة',
        choosePackage: 'اختر هذه الباقة',
        replacePackage: 'استبدال الباقة المختارة',
        chooseDessert: 'اختر هذا المستوى',
        replaceDessert: 'استبدال مستوى الحلى',
        addTray: 'أضف للسلة',
        addBundle: 'أضف التجميعة',
        selected: 'مختار في السلة',
        added: 'مضاف',
        quantity: 'الكمية',
        remove: 'حذف',
        emptyCartError: 'أضف عناصر إلى السلة أولاً قبل الإرسال.',
        missingCustomerError: 'يرجى إدخال اسم العميل ورقم الجوال قبل إرسال الطلب.',
        missingEmailError: 'يرجى إدخال البريد الإلكتروني قبل إرسال الطلب بالإيميل.',
        emailSuccess: 'تم إرسال الطلب بالإيميل بنجاح.',
        emailConfigError: 'أضف VITE_EMAILJS_PUBLIC_KEY أولاً لتفعيل الإرسال بالإيميل.',
      },
    },
    en: {
      heroBadge: 'Food Menu',
      heroTitle: 'A more premium view for the most important part of the experience',
      heroDescription:
        'The menu page now starts from the buffet and dessert experience, with richer structure, clearer sections, and editorial imagery drawn from your actual brochure assets.',
      heroPrimary: 'Explore Buffet',
      heroDessert: 'Go to Dessert Buffet',
      heroBrochure: 'Paper menu images',
      heroPdf: 'Full PDF',
      watchVideo: 'Watch quick video',
      buffetEyebrow: 'Main focus',
      buffetTitle: 'Main Buffet',
      buffetDescription:
        'Choose the package, move across sections quickly, and review every dish as a standalone item instead of relying on brochure imagery alone.',
      selectedPackage: 'Selected package',
      packageHighlights: 'Why this package?',
      sectionIdea: 'Section concept',
      sectionPreview: 'Section image',
      sectionChooserTitle: 'Pick a section quickly',
      sectionChooserHint: 'Start from the section you care about, then view its full details without loading every section at once.',
      featuredItemsTitle: 'Highlighted items in this section',
      allItemsTitle: 'All items in this section',
      dessertEyebrow: 'Clear comparison',
      dessertTitle: 'Dessert Buffet',
      dessertDescription:
        'Each dessert level now stands on its own, showing what expands from one level to the next and how the display becomes richer.',
      selectedLevel: 'Selected level',
      dessertSpotlight: 'Standout items in this level',
      dessertAdded: 'New additions in this level',
      dessertBase: 'Core items',
      traysEyebrow: 'Prepared trays',
      traysTitle: 'Miller Sweets',
      traysDescription:
        'Prepared trays now use tighter, product-first imagery with price, count, and category called out more clearly.',
      filterAll: 'All',
      filterSweet: 'Sweet',
      filterSavory: 'Savory',
      sweetLabel: 'Sweet',
      savoryLabel: 'Savory',
      priceLabel: 'Price',
      countLabel: 'Count',
      navBuffet: 'Main Buffet',
      navDessert: 'Dessert Buffet',
      navTrays: 'Miller Trays',
      navBundles: 'Bundles',
      navPreviews: 'Brochure',
      bundlesEyebrow: 'Bundles by guest count',
      bundlesTitle: 'Ready combinations',
      bundlesDescription:
        'For faster decisions, these prepared combinations group trays by the expected guest count.',
      includesLabel: 'Includes',
      previewsEyebrow: 'Original brochure',
      previewsTitle: 'Reference pages',
      previewsDescription:
        'The original brochure pages remain available, while the modern reading experience stays front and center.',
      brochurePageTitle: 'Paper menu as images',
      brochurePageDescription:
        'A separate page that presents the original brochure pages as organized images for a simpler, less distracting review.',
      brochurePageCta: 'Open page',
      openPreview: 'Open preview',
      note: 'The items shown here reflect the current brochure and can still be aligned with the final event arrangement.',
      ctaTitle: 'The next step is much easier now',
      ctaDescription:
        'Once the sections feel clearer, you can move straight into booking, open the full PDF, or contact us to align the final menu.',
      bookingLabel: 'Start booking',
      callLabel: 'Call now',
      pdfLabel: 'Open PDF',
      videoPlayback: 'Video playback',
      cart: {
        openLabel: 'Cart',
        title: 'Order cart',
        description: 'Review your selections, add your details, then send the request directly via WhatsApp.',
        emptyTitle: 'Your cart is empty',
        emptyDescription: 'Choose a buffet package, dessert level, trays, or bundles and they will appear here in a clean layout.',
        customerInfoTitle: 'Customer details',
        customerNameLabel: 'Name',
        customerPhoneLabel: 'Phone',
        customerEmailLabel: 'Email',
        customerNotesLabel: 'Notes',
        customerNamePlaceholder: 'Enter the customer name',
        customerPhonePlaceholder: '05xxxxxxxx',
        customerEmailPlaceholder: 'example@email.com',
        customerNotesPlaceholder: 'Any extra details about the order or event',
        clearLabel: 'Clear cart',
        sendLabel: 'Send via WhatsApp',
        sendEmailLabel: 'Send by email',
        buffetSection: 'Main buffet',
        dessertSection: 'Dessert buffet',
        traysSection: 'Miller trays',
        bundlesSection: 'Ready bundles',
        choosePackage: 'Choose this package',
        replacePackage: 'Replace selected package',
        chooseDessert: 'Choose this level',
        replaceDessert: 'Replace dessert level',
        addTray: 'Add to cart',
        addBundle: 'Add bundle',
        selected: 'Selected in cart',
        added: 'Added',
        quantity: 'Quantity',
        remove: 'Remove',
        emptyCartError: 'Add items to the cart before sending.',
        missingCustomerError: 'Please enter the customer name and phone number before sending the order.',
        missingEmailError: 'Please enter the email address before sending the order by email.',
        emailSuccess: 'The order has been sent by email successfully.',
        emailConfigError: 'Add VITE_EMAILJS_PUBLIC_KEY first to enable email sending.',
      },
    },
  });

  const quickStartContent = pickLocalized(i18n.language, {
    ar: {
      badge: 'الاختيار أسهل الآن',
      title: '3 خطوات واضحة حتى لا يتوه العميل داخل المنيو',
      description:
        'رتبنا الصفحة بحيث تبدأ من فهم القسم، ثم إضافة ما يناسبك للسلة، ثم إرسال الطلب مباشرة من نفس الصفحة بدون الحاجة لمكالمة.',
      steps: [
        { label: '01', title: 'اختر القسم', description: 'ابدأ من البوفيه أو الحلى أو الصواني حسب ما تريد ترتيبه أولاً.' },
        { label: '02', title: 'أضف للسلة', description: 'كل بطاقة فيها معاينة واضحة وزر مستقل للإضافة حتى لا تختلط المشاهدة بالطلب.' },
        { label: '03', title: 'أرسل فورًا', description: 'راجع السلة وأرسل الطلب مباشرة عبر واتساب أو الإيميل من غير أي تعقيد.' },
      ],
    },
    en: {
      badge: 'Clearer ordering flow',
      title: 'A 3-step layout so customers do not get lost in the menu',
      description:
        'The page now guides visitors from understanding the category, to adding items to the cart, to sending the request directly without needing an initial call.',
      steps: [
        { label: '01', title: 'Pick the category', description: 'Start with buffet, dessert, trays, or bundles depending on what matters first.' },
        { label: '02', title: 'Add to cart', description: 'Every card separates preview from ordering so viewing never interrupts the request flow.' },
        { label: '03', title: 'Send directly', description: 'Review the cart and send the request by WhatsApp or email from the same page.' },
      ],
    },
  });

  const sectionCardCopy = pickLocalized(i18n.language, {
    ar: {
      previewHint: 'اضغط على الصورة للمعاينة، واستخدم الزر لإضافة الصنف إلى السلة.',
      cards: {
        buffet: {
          description: 'الباقات الرئيسية مع تفاصيل كل قسم داخلها حتى يفهم العميل الفروق بسرعة.',
          countLabel: '2 باقة رئيسية',
        },
        dessert: {
          description: 'مقارنة مباشرة بين مستويات الحلى لتوضيح الفرق بين كل مستوى.',
          countLabel: '3 مستويات حلى',
        },
        trays: {
          description: 'صواني مفردة بالصور والسعر والعدد حتى يكون الاختيار أسرع على الموبايل.',
          countLabel: 'صواني جاهزة',
        },
        bundles: {
          description: 'تجميعات جاهزة حسب عدد الضيوف لمن يريد قرارًا أسرع بدون تركيب يدوي.',
          countLabel: 'تجميعات حسب العدد',
        },
      },
    },
    en: {
      previewHint: 'Tap the image to preview it, and use the action button to add the item to the cart.',
      cards: {
        buffet: {
          description: 'Main buffet packages with section-by-section detail so the difference is easy to understand.',
          countLabel: '2 main packages',
        },
        dessert: {
          description: 'A direct comparison between dessert levels so each level feels clearer before ordering.',
          countLabel: '3 dessert levels',
        },
        trays: {
          description: 'Single trays with image, price, and count for faster mobile browsing.',
          countLabel: 'Ready trays',
        },
        bundles: {
          description: 'Prepared bundles based on guest count for customers who want a faster decision.',
          countLabel: 'Bundles by audience',
        },
      },
    },
  });

  const cartAssistCopy = pickLocalized(i18n.language, {
    ar: {
      summaryTitle: 'ملخص سريع قبل الإرسال',
      directOrderTitle: 'اطلب مباشرة من السلة',
      directOrderDescription:
        'لا يحتاج العميل لمكالمة أولية. يكفي أن يراجع الاختيارات ويضيف بياناته ثم يرسل الطلب مباشرة.',
      buffetCountLabel: 'البوفيه',
      dessertCountLabel: 'الحلى',
      traysCountLabel: 'الصواني',
      bundlesCountLabel: 'التجميعات',
      footerHint: 'إذا كانت السلة جاهزة، يمكنك إرسال الطلب مباشرة من هنا.',
      totalSelected: 'إجمالي الاختيارات',
    },
    en: {
      summaryTitle: 'Quick summary before sending',
      directOrderTitle: 'Order directly from the cart',
      directOrderDescription:
        'Customers do not need to call first. They can review selections, add details, and send the request directly.',
      buffetCountLabel: 'Buffet',
      dessertCountLabel: 'Dessert',
      traysCountLabel: 'Trays',
      bundlesCountLabel: 'Bundles',
      footerHint: 'Once the cart looks right, send the request directly from here.',
      totalSelected: 'Total selections',
    },
  });

  useEffect(() => {
    setActiveSectionId(getDefaultSectionId(activeBuffet));
  }, [activeBuffet]);

  useEffect(() => {
    if (isMobile) return undefined;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-package-id="${activeBuffetId}"][data-section-id]`)
    );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const nextActive = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (!nextActive) return;

        const sectionId = nextActive.target.getAttribute('data-section-id');
        if (sectionId) setActiveSectionId(sectionId);
      },
      {
        threshold: [0.2, 0.35, 0.55],
        rootMargin: '-18% 0px -52% 0px',
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [activeBuffetId, isMobile]);

  useEffect(() => {
    if (isMobile) return undefined;

    const dessertLevels = Array.from(document.querySelectorAll<HTMLElement>('[data-dessert-id]'));

    if (!dessertLevels.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const nextActive = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (!nextActive) return;

        const levelId = nextActive.target.getAttribute('data-dessert-id') as DessertBuffetLevel['id'] | null;
        if (levelId) setActiveDessertId(levelId);
      },
      {
        threshold: [0.2, 0.35, 0.55],
        rootMargin: '-18% 0px -52% 0px',
      }
    );

    dessertLevels.forEach((level) => observer.observe(level));

    return () => observer.disconnect();
  }, [isMobile]);

  const openImage = (asset: PreviewAsset) => setSelectedImage(asset);

  const jumpToPackage = (packageId: BuffetPackage['id']) => {
    setActiveBuffetId(packageId);
    if (isMobile) return;

    document.getElementById(packageAnchorId(packageId))?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const jumpToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    if (isMobile) return;

    document.getElementById(sectionAnchorId(activeBuffet.id, sectionId))?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const [activeCategoryId, setActiveCategoryId] = useState<string>('buffet-showcase');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 1000);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuCategories = useMemo(
    () => [
      { id: 'buffet-showcase', label: content.navBuffet, icon: UtensilsCrossed },
      { id: 'dessert-showcase', label: content.navDessert, icon: Candy },
      { id: 'trays-section', label: content.navTrays, icon: ChefHat },
      { id: 'bundles-section', label: content.navBundles, icon: Users },
    ],
    [content.navBuffet, content.navDessert, content.navTrays, content.navBundles]
  );

  const sectionOverviewCards = useMemo(
    () => [
      {
        id: 'buffet-showcase',
        label: content.navBuffet,
        icon: UtensilsCrossed,
        description: sectionCardCopy.cards.buffet.description,
        countLabel: sectionCardCopy.cards.buffet.countLabel,
      },
      {
        id: 'dessert-showcase',
        label: content.navDessert,
        icon: Candy,
        description: sectionCardCopy.cards.dessert.description,
        countLabel: sectionCardCopy.cards.dessert.countLabel,
      },
      {
        id: 'trays-section',
        label: content.navTrays,
        icon: ChefHat,
        description: sectionCardCopy.cards.trays.description,
        countLabel: sectionCardCopy.cards.trays.countLabel,
      },
      {
        id: 'bundles-section',
        label: content.navBundles,
        icon: Users,
        description: sectionCardCopy.cards.bundles.description,
        countLabel: sectionCardCopy.cards.bundles.countLabel,
      },
    ],
    [
      content.navBuffet,
      content.navDessert,
      content.navTrays,
      content.navBundles,
      sectionCardCopy,
    ]
  );

  useEffect(() => {
    const observers = menuCategories.map(cat => {
      const el = document.getElementById(cat.id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) setActiveCategoryId(cat.id);
        },
        { threshold: 0.1, rootMargin: '-20% 0px -60% 0px' }
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, [menuCategories]);

  const jumpToCategory = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 140; // Combined height of header + menu nav
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const jumpToDessert = (levelId: DessertBuffetLevel['id']) => {
    setActiveDessertId(levelId);
    if (isMobile) return;

    const el = document.getElementById(dessertAnchorId(levelId));
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 160;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const openCartPage = () => navigate('/menu/cart');

  const selectBuffetPackage = (pkg: BuffetPackage) => {
    setCart((current) => ({
      ...current,
      buffetPackage: {
        type: 'buffet-package',
        id: pkg.id,
        name: pkg.name,
        description: pkg.description,
      },
    }));
  };

  const selectDessertLevel = (level: DessertBuffetLevel) => {
    setCart((current) => ({
      ...current,
      dessertLevel: {
        type: 'dessert-level',
        id: level.id,
        name: level.name,
        summary: level.summary,
      },
    }));
  };

  const addTrayToCart = (tray: MillerTray) => {
    setCart((current) => {
      const existingItem = current.trays.find((item) => item.id === tray.id);

      if (existingItem) {
        return {
          ...current,
          trays: current.trays.map((item) =>
            item.id === tray.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }

      return {
        ...current,
        trays: [
          ...current.trays,
          {
            type: 'tray',
            id: tray.id,
            name: tray.name,
            quantity: 1,
            price: tray.price,
            countLabel: tray.count,
            note: tray.note,
          },
        ],
      };
    });
  };

  const addBundleToCart = (bundle: MillerBundle) => {
    setCart((current) => {
      const existingItem = current.bundles.find((item) => item.id === bundle.id);

      if (existingItem) {
        return {
          ...current,
          bundles: current.bundles.map((item) =>
            item.id === bundle.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }

      return {
        ...current,
        bundles: [
          ...current.bundles,
          {
            type: 'bundle',
            id: bundle.id,
            name: bundle.title,
            quantity: 1,
            price: bundle.price,
            people: bundle.people,
            trayCount: bundle.trayCount,
            items: bundle.items,
            note: bundle.note,
          },
        ],
      };
    });
  };

  const updateCartQuantity = (type: 'tray' | 'bundle', id: string, quantity: number) => {
    const safeQuantity = Math.max(1, quantity);

    setCart((current) => ({
      ...current,
      [type === 'tray' ? 'trays' : 'bundles']: current[type === 'tray' ? 'trays' : 'bundles'].map(
        (item) => (item.id === id ? { ...item, quantity: safeQuantity } : item)
      ),
    }));
  };

  const removeCartItem = (type: 'buffet-package' | 'dessert-level' | 'tray' | 'bundle', id?: string) => {
    setCart((current) => {
      if (type === 'buffet-package') {
        return { ...current, buffetPackage: undefined };
      }

      if (type === 'dessert-level') {
        return { ...current, dessertLevel: undefined };
      }

      if (type === 'tray') {
        return {
          ...current,
          trays: current.trays.filter((item) => item.id !== id),
        };
      }

      return {
        ...current,
        bundles: current.bundles.filter((item) => item.id !== id),
      };
    });
  };

  const clearCart = () => {
    setCart(createEmptyCart());
  };

  const handleCustomerInfoChange = (
    field: keyof OrderCustomerInfo,
    value: string
  ) => {
    setCustomerInfo((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSendToWhatsApp = () => {
    if (cartItemCount === 0) {
      toast.error(content.cart.emptyCartError);
      return;
    }

    if (!customerInfo.name.trim() || !customerInfo.phone.trim()) {
      toast.error(content.cart.missingCustomerError);
      return;
    }

    const message = buildMenuOrderMessage({
      language: i18n.language,
      customer: customerInfo,
      cart,
    });

    window.open(
      `https://wa.me/${MENU_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setIsCartOpen(false);
  };

  const handleSendByEmail = async () => {
    if (cartItemCount === 0) {
      toast.error(content.cart.emptyCartError);
      return;
    }

    if (!customerInfo.name.trim() || !customerInfo.phone.trim()) {
      toast.error(content.cart.missingCustomerError);
      return;
    }

    if (!customerInfo.email.trim()) {
      toast.error(content.cart.missingEmailError);
      return;
    }

    if (!isEmailJsConfigured()) {
      toast.error(content.cart.emailConfigError);
      return;
    }

    const message = buildMenuOrderMessage({
      language: i18n.language,
      customer: customerInfo,
      cart,
    });

    try {
      await sendEmailJsTemplate({
      subject: isEnglish ? 'New menu order request' : 'طلب جديد من المنيو',
      request_type: isEnglish ? 'Menu Order' : 'طلب من المنيو',
      customer_name: customerInfo.name.trim(),
      customer_email: customerInfo.email.trim(),
      customer_phone: customerInfo.phone.trim(),
      reply_to: customerInfo.email.trim(),
      message,
      menu_summary: message,
      source_page: '/menu',
      notes: customerInfo.notes.trim(),
    });

      toast.success(content.cart.emailSuccess);
    } catch {
      toast.error(isEnglish ? 'Failed to send the order by email.' : 'تعذر إرسال الطلب بالإيميل حالياً.');
    }
  };

  const cartPanelBody = (
    <div className="flex min-h-0 flex-1 flex-col bg-[#0B0B0B] text-right text-white">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-5 sm:px-5">
        {cartItemCount === 0 ? (
          <div className="mt-4 rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] px-5 py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-yellow-400/20 bg-yellow-400/10 text-yellow-300">
              <ShoppingBag size={22} />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">{content.cart.emptyTitle}</h3>
            <p className="mt-2 text-sm leading-7 text-white/60">{content.cart.emptyDescription}</p>
          </div>
        ) : (
          <div className="mt-4 space-y-5">
            <div className="rounded-[28px] border border-yellow-400/18 bg-yellow-400/10 p-4 sm:p-5">
              <div className={cn('gap-4', isMobile ? 'grid' : 'flex items-start justify-between')}>
                <div className={cn(isMobile && 'order-2')}>
                  <p className="text-sm font-semibold text-yellow-200">{cartAssistCopy.directOrderTitle}</p>
                  <p className="mt-2 text-sm leading-7 text-white/72">{cartAssistCopy.directOrderDescription}</p>
                </div>
                <div
                  className={cn(
                    'border border-yellow-400/20 bg-black/20 text-yellow-100',
                    isMobile
                      ? 'order-1 flex items-center justify-between rounded-[22px] px-4 py-3'
                      : 'rounded-full px-3 py-2 text-sm font-semibold'
                  )}
                >
                  <span className={cn(isMobile ? 'text-sm font-medium text-yellow-50/90' : 'hidden')}>
                    {cartAssistCopy.totalSelected}
                  </span>
                  <span className={cn(isMobile ? 'text-2xl font-bold text-white' : 'text-sm font-semibold')}>
                    {isMobile ? cartItemCount : `${cartAssistCopy.totalSelected}: ${cartItemCount}`}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: cartAssistCopy.buffetCountLabel, value: cart.buffetPackage ? 1 : 0 },
                  { label: cartAssistCopy.dessertCountLabel, value: cart.dessertLevel ? 1 : 0 },
                  { label: cartAssistCopy.traysCountLabel, value: selectedTrayCount },
                  { label: cartAssistCopy.bundlesCountLabel, value: selectedBundleCount },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-4 text-center sm:px-5"
                  >
                    <div className="text-2xl font-bold text-white sm:text-3xl">{item.value}</div>
                    <div className="mt-1 text-xs leading-6 text-white/55 sm:text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {cart.buffetPackage && (
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <div className={cn('gap-3', isMobile ? 'grid' : 'flex items-center justify-between')}>
                  <div className="min-w-0">
                    <p className="text-sm text-yellow-300">{content.cart.buffetSection}</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">{cart.buffetPackage.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCartItem('buffet-package')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:border-red-400/40 hover:text-red-200',
                      isMobile && 'w-full justify-center'
                    )}
                  >
                    <Trash2 size={14} />
                    <span>{content.cart.remove}</span>
                  </button>
                </div>
                {cart.buffetPackage.description && (
                  <p className="mt-3 text-sm leading-7 text-white/65">{cart.buffetPackage.description}</p>
                )}
                <div className="mt-4 inline-flex rounded-full border border-yellow-400/15 bg-yellow-400/10 px-3 py-1.5 text-sm text-yellow-100">
                  {content.priceLabel}: {isEnglish ? 'Custom quote' : 'حسب الطلب'}
                </div>
              </div>
            )}

            {cart.dessertLevel && (
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <div className={cn('gap-3', isMobile ? 'grid' : 'flex items-center justify-between')}>
                  <div className="min-w-0">
                    <p className="text-sm text-yellow-300">{content.cart.dessertSection}</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">{cart.dessertLevel.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCartItem('dessert-level')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:border-red-400/40 hover:text-red-200',
                      isMobile && 'w-full justify-center'
                    )}
                  >
                    <Trash2 size={14} />
                    <span>{content.cart.remove}</span>
                  </button>
                </div>
                {cart.dessertLevel.summary && (
                  <p className="mt-3 text-sm leading-7 text-white/65">{cart.dessertLevel.summary}</p>
                )}
                <div className="mt-4 inline-flex rounded-full border border-yellow-400/15 bg-yellow-400/10 px-3 py-1.5 text-sm text-yellow-100">
                  {content.priceLabel}: {isEnglish ? 'Custom quote' : 'حسب الطلب'}
                </div>
              </div>
            )}

            {cart.trays.length > 0 && (
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <p className="text-sm text-yellow-300">{content.cart.traysSection}</p>
                <div className="mt-4 space-y-3">
                  {cart.trays.map((item) => (
                    <div key={item.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                      <div className={cn('gap-3', isMobile ? 'grid' : 'flex items-start justify-between')}>
                        <div className="min-w-0">
                          <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                          <p className="mt-1 text-sm text-white/55">
                            {content.priceLabel}: {item.price ? `${item.price} ${isEnglish ? 'SAR' : 'ر.س'}` : isEnglish ? 'Custom quote' : 'حسب الطلب'}
                          </p>
                          {item.countLabel && (
                            <p className="mt-1 text-sm text-white/50">
                              {content.countLabel}: {item.countLabel}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCartItem('tray', item.id)}
                          className={cn(
                            'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:border-red-400/40 hover:text-red-200',
                            isMobile && 'h-11 w-full rounded-[16px]'
                          )}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div
                        className={cn(
                          'mt-4 border border-white/10 bg-white/5 px-3 py-2',
                          isMobile
                            ? 'rounded-[18px]'
                            : 'flex items-center justify-between gap-3 rounded-full'
                        )}
                      >
                        <div className={cn(isMobile ? 'mb-3 text-center' : 'text-sm text-white/60')}>
                          <span className="text-sm text-white/60">{content.cart.quantity}</span>
                        </div>
                        <div className={cn('flex items-center gap-2', isMobile && 'justify-center')}>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity('tray', item.id, item.quantity - 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
                          >
                            <Minus size={16} />
                          </button>
                          <div className="min-w-10 text-center text-lg font-semibold text-white">
                            {item.quantity}
                          </div>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity('tray', item.id, item.quantity + 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cart.bundles.length > 0 && (
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <p className="text-sm text-yellow-300">{content.cart.bundlesSection}</p>
                <div className="mt-4 space-y-3">
                  {cart.bundles.map((item) => (
                    <div key={item.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                      <div className={cn('gap-3', isMobile ? 'grid' : 'flex items-start justify-between')}>
                        <div className="min-w-0">
                          <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                          <p className="mt-1 text-sm text-white/55">
                            {content.priceLabel}: {item.price ? `${item.price} ${isEnglish ? 'SAR' : 'ر.س'}` : isEnglish ? 'Custom quote' : 'حسب الطلب'}
                          </p>
                          {item.people && (
                            <p className="mt-1 text-sm text-white/50">{item.people}</p>
                          )}
                          {item.trayCount && (
                            <p className="mt-1 text-sm text-white/50">{item.trayCount}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCartItem('bundle', item.id)}
                          className={cn(
                            'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:border-red-400/40 hover:text-red-200',
                            isMobile && 'h-11 w-full rounded-[16px]'
                          )}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div
                        className={cn(
                          'mt-4 border border-white/10 bg-white/5 px-3 py-2',
                          isMobile
                            ? 'rounded-[18px]'
                            : 'flex items-center justify-between gap-3 rounded-full'
                        )}
                      >
                        <div className={cn(isMobile ? 'mb-3 text-center' : 'text-sm text-white/60')}>
                          <span className="text-sm text-white/60">{content.cart.quantity}</span>
                        </div>
                        <div className={cn('flex items-center gap-2', isMobile && 'justify-center')}>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity('bundle', item.id, item.quantity - 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
                          >
                            <Minus size={16} />
                          </button>
                          <div className="min-w-10 text-center text-lg font-semibold text-white">
                            {item.quantity}
                          </div>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity('bundle', item.id, item.quantity + 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-5 rounded-[28px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
          <div className="mb-4 rounded-[22px] border border-white/10 bg-black/20 px-4 py-4">
            <p className="text-sm font-semibold text-yellow-300">{cartAssistCopy.summaryTitle}</p>
            <p className="mt-2 text-sm leading-7 text-white/58">{cartAssistCopy.footerHint}</p>
          </div>
          <h3 className="text-lg font-semibold text-white">{content.cart.customerInfoTitle}</h3>
          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-white/70">{content.cart.customerNameLabel}</label>
              <input
                type="text"
                value={customerInfo.name}
                onChange={(event) => handleCustomerInfoChange('name', event.target.value)}
                placeholder={content.cart.customerNamePlaceholder}
                className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-white/70">{content.cart.customerPhoneLabel}</label>
              <input
                type="tel"
                value={customerInfo.phone}
                onChange={(event) => handleCustomerInfoChange('phone', event.target.value)}
                placeholder={content.cart.customerPhonePlaceholder}
                className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-white/70">{content.cart.customerEmailLabel}</label>
              <input
                type="email"
                value={customerInfo.email}
                onChange={(event) => handleCustomerInfoChange('email', event.target.value)}
                placeholder={content.cart.customerEmailPlaceholder}
                className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-white/70">{content.cart.customerNotesLabel}</label>
              <textarea
                value={customerInfo.notes}
                onChange={(event) => handleCustomerInfoChange('notes', event.target.value)}
                placeholder={content.cart.customerNotesPlaceholder}
                rows={4}
                className="w-full resize-none rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#090909] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="mb-3 flex items-center justify-between text-sm text-white/60">
          <span>{content.cart.openLabel}</span>
          <span>{cartItemCount}</span>
        </div>
        <div className="grid gap-3">
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition hover:border-white/20 hover:text-white"
          >
            <Trash2 size={16} />
            <span>{content.cart.clearLabel}</span>
          </button>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleSendToWhatsApp}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-5 py-3 text-sm font-semibold text-yellow-100 transition hover:border-yellow-400/45 hover:bg-yellow-400/15"
            >
              <MessageCircle size={16} />
              <span>{content.cart.sendLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                void handleSendByEmail();
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-5 py-3 text-sm font-semibold text-[#111111] transition hover:from-yellow-400 hover:to-yellow-500"
            >
              <Mail size={16} />
              <span>{content.cart.sendEmailLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="menu-page min-h-screen overflow-hidden">
      <section className="menu-hero-shell relative flex min-h-[72vh] items-center overflow-hidden sm:min-h-screen">
        <VideoBackground
          videoSrc={menuHeroVideo.src}
          posterSrc={menuHeroVideo.posterSrc}
          overlayOpacity={0.3}
        />
        <div className="menu-hero-mesh absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,228,166,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.18),transparent_24%),linear-gradient(180deg,rgba(8,8,8,0.14),rgba(8,8,8,0.6))]" />

        <div className="menu-shell-width relative z-10 py-8 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/22 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
                <Sparkles size={16} />
                <span>{content.heroBadge}</span>
              </div>

              <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight gold-text sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl">
                {content.heroTitle}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/74 sm:mt-5 sm:text-lg sm:leading-8">{content.heroDescription}</p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <a
                  href="#buffet-showcase"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3.5 font-semibold text-[#111111] transition hover:from-yellow-400 hover:to-yellow-500"
                >
                  <ArrowUpRight size={18} />
                  <span>{content.heroPrimary}</span>
                </a>
                <a
                  href="#dessert-showcase"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-yellow-400/40 hover:bg-white/10"
                >
                  <Candy size={18} />
                  <span>{content.heroDessert}</span>
                </a>
                <Link
                  to="/menu-brochure"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-yellow-400/40 hover:bg-white/10"
                >
                  <ScrollText size={18} />
                  <span>{content.heroBrochure}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(menuHeroVideo.src)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-6 py-3.5 font-semibold text-yellow-100 transition hover:border-yellow-400/45 hover:bg-yellow-400/15"
                >
                  <Play size={18} className="fill-current" />
                  <span>{content.watchVideo}</span>
                </button>

              </div>

            </AnimatedSection>

            <AnimatedSection delay={0.12} animation="fadeUp" className={cn(isMobile && 'hidden lg:block')}>
              <div className="menu-glass-card overflow-hidden rounded-[34px] border border-white/10 bg-black/30 p-4 shadow-[0_36px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5">
                <button
                  type="button"
                  onClick={() =>
                    openImage({
                      src: activeBuffet.brochureImage,
                      title: activeBuffet.name,
                      caption: activeBuffet.description,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-[28px]"
                >
                  <div className="media-sheen absolute inset-0 z-10" />
                  <div className={getMenuMediaFrameClassName(activeBuffet.brochureImage, 'rounded-[28px]')}>
                    <img
                      src={activeBuffet.brochureImage}
                      alt={activeBuffet.name}
                      className={getMenuMediaImageClassName(
                        activeBuffet.brochureImage,
                        'transition-transform duration-700 group-hover:scale-[1.01]'
                      )}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-5 pb-5">
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-[0.24em] text-yellow-300/75">
                        {content.selectedPackage}
                      </p>
                      <h2 className="mt-2 text-3xl font-semibold text-white">{activeBuffet.name}</h2>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white backdrop-blur-md transition group-hover:bg-yellow-400 group-hover:text-[#111111]">
                      <ImageIcon size={18} />
                    </div>
                  </div>
                </button>


              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="menu-topography border-y border-white/8 bg-[linear-gradient(180deg,#090909,#111111)] py-8 sm:py-10">
        <div className="menu-shell-width space-y-6">
          <AnimatedSection className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <Sparkles size={15} />
              <span>{quickStartContent.badge}</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              {quickStartContent.title}
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/66 sm:text-base">
              {quickStartContent.description}
            </p>
          </AnimatedSection>

          <div className={cn('gap-3', isMobile ? 'grid grid-cols-1' : 'grid md:grid-cols-3')}>
            {quickStartContent.steps.map((step) => (
              <AnimatedSection key={step.label}>
                <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 text-right">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-yellow-400/22 bg-yellow-400/10 text-sm font-semibold text-yellow-300">
                    {step.label}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
                  <p className={cn('mt-2 text-sm leading-7 text-white/62', isMobile && 'leading-6')}>{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {sectionOverviewCards.map((card) => {
              const Icon = card.icon;
              const isActive = activeCategoryId === card.id;

              return (
                <AnimatedSection key={card.id}>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(card.id)}
                    className={cn(
                      'h-full w-full rounded-[28px] border p-5 text-right transition-all',
                      isActive
                        ? 'border-yellow-400/35 bg-yellow-400/10'
                        : 'border-white/10 bg-white/[0.04] hover:border-yellow-400/25 hover:bg-white/[0.06]'
                    )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-right">
                          <p className="text-sm font-semibold text-white">{card.label}</p>
                          {!isMobile && <p className="mt-2 text-sm leading-7 text-white/62">{card.description}</p>}
                        </div>
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/20 text-yellow-300">
                          <Icon size={18} />
                      </div>
                    </div>
                    <div className="mt-4 inline-flex rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-yellow-100">
                      {card.countLabel}
                    </div>
                  </button>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <div className="menu-global-nav sticky top-[72px] z-40 border-b border-white/10 bg-black/80 py-2.5 backdrop-blur-xl sm:top-[96px] sm:py-4">
        <div className="menu-shell-width flex gap-3 overflow-x-auto px-4 scrollbar-hide">
          {menuCategories.map((cat) => {
            const Icon = cat.icon;
            const active = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => jumpToCategory(cat.id)}
                className={cn(
                  'flex items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-6 sm:py-3',
                  active
                    ? 'border-yellow-400 bg-yellow-400/10 text-yellow-300 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                    : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white'
                )}
              >
                <Icon size={16} className={cn('transition-transform duration-300', active && 'scale-110')} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section id="buffet-showcase" className="menu-topography bg-[#0C0C0C] py-12 sm:py-16">
        <div className="menu-shell-width">
          <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <UtensilsCrossed size={16} />
              <span>{content.buffetEyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{content.buffetTitle}</h2>
            <p className="mt-4 text-white/66 sm:text-lg">{content.buffetDescription}</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/45">
              {sectionCardCopy.previewHint}
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            <AnimatedSection animation="fadeUp">
              <div className="menu-shell-card rounded-[34px] border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)] xl:items-start">
                  <div className="space-y-4">
                    <div className="menu-glass-card rounded-[30px] border border-white/10 bg-white/[0.04] p-3">
                      <div className="mb-3 flex items-center gap-3 px-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-yellow-400/25 bg-yellow-400/10 text-sm font-semibold text-yellow-300">
                          1
                        </span>
                        <div className="text-sm text-white/72">{content.selectedPackage}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 rounded-[24px] border border-white/10 bg-black/25 p-1">
                        {buffetPackages.map((pkg) => (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => jumpToPackage(pkg.id)}
                            className={cn(
                              'rounded-[20px] px-4 py-4 text-sm font-medium transition-all',
                              activeBuffetId === pkg.id
                                ? 'bg-yellow-400 text-[#111111]'
                                : 'bg-transparent text-white/68 hover:bg-white/8 hover:text-white'
                            )}
                          >
                            {pkg.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="menu-glass-card rounded-[30px] border border-white/10 bg-white/[0.04] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm text-yellow-300">
                        <Sparkles size={15} />
                        <span>{content.packageHighlights}</span>
                      </div>
                      <div className="space-y-3">
                        {activeBuffet.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="rounded-[20px] border border-white/10 bg-black/15 px-4 py-4 text-sm leading-7 text-white/72"
                          >
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="menu-glass-card rounded-[30px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                    <div className="grid gap-5 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
                      <button
                        type="button"
                        onClick={() =>
                          openImage({
                            src: activeBuffet.brochureImage,
                            title: activeBuffet.name,
                            caption: activeBuffet.description,
                          })
                        }
                        className="group relative block overflow-hidden rounded-[26px]"
                      >
                        <div className="media-sheen absolute inset-0 z-10" />
                        <div
                          className={getMenuMediaFrameClassName(
                            activeBuffet.brochureImage,
                            'rounded-[26px]'
                          )}
                        >
                          <img
                            src={activeBuffet.brochureImage}
                            alt={activeBuffet.name}
                            className={getMenuMediaImageClassName(
                              activeBuffet.brochureImage,
                              'transition-transform duration-700 group-hover:scale-[1.01]'
                            )}
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                      </button>

                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-yellow-300/74">
                          {activeBuffet.label}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                          {activeBuffet.name}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-white/68 sm:text-base">
                          {activeBuffet.description}
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => selectBuffetPackage(activeBuffet)}
                            className={cn(
                              'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all',
                              cart.buffetPackage?.id === activeBuffet.id
                                ? 'border border-yellow-400/30 bg-yellow-400/10 text-yellow-200 hover:border-yellow-400/50'
                                : 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#111111] hover:from-yellow-400 hover:to-yellow-500'
                            )}
                          >
                            {cart.buffetPackage?.id === activeBuffet.id ? <Check size={16} /> : <UtensilsCrossed size={16} />}
                            <span>
                              {cart.buffetPackage?.id === activeBuffet.id
                                ? content.cart.replacePackage
                                : content.cart.choosePackage}
                            </span>
                          </button>
                          {cart.buffetPackage?.id === activeBuffet.id && (
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                              <Check size={15} />
                              <span>{content.cart.selected}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeUp" delay={0.1}>
              <div className="space-y-5">
                <div className="menu-nav-shell relative z-10 rounded-[26px] border border-white/10 bg-[#0a0a0a]/92 p-3 backdrop-blur-2xl md:sticky md:top-[136px] lg:top-[160px]">
                  <div className="mb-3 flex items-center gap-3 px-1">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-yellow-400/25 bg-yellow-400/10 text-sm font-semibold text-yellow-300">
                      2
                    </span>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-yellow-300">
                      <ScrollText size={15} />
                      <span>{content.sectionChooserTitle}</span>
                    </div>
                  </div>
                  <p className="mb-4 text-sm leading-7 text-white/66">{content.sectionChooserHint}</p>

                  {isMobile && activeSection && (
                    <div className="mb-4 rounded-[24px] border border-yellow-400/18 bg-yellow-400/10 px-4 py-4 text-right">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-yellow-200/78">
                        {content.selectedPackage}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">{activeBuffet.name}</h3>
                      <p className="mt-2 text-sm text-white/65">{activeSection.title}</p>
                      <p className="mt-2 text-xs leading-6 text-white/50">
                        {activeBuffet.sections.length} {isEnglish ? 'sections available' : 'أقسام متاحة داخل الباقة'}
                      </p>
                    </div>
                  )}

                  <div
                    className={cn(
                      isMobile
                        ? 'menu-nav-scroll flex gap-2 overflow-x-auto pb-1'
                        : 'menu-nav-scroll flex gap-3 overflow-x-auto pb-1'
                    )}
                  >
                    {activeBuffet.sections.map((section) => {
                      const Icon = sectionIcons[section.id] ?? ChefHat;

                      return (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => jumpToSection(section.id)}
                          className={cn(
                            'menu-nav-pill inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm transition-all',
                            isMobile ? 'min-w-max justify-center text-center' : 'min-w-max',
                            activeSectionId === section.id
                              ? 'border-yellow-400 bg-yellow-400 text-[#111111]'
                              : 'border-white/10 bg-white/5 text-white/72 hover:border-yellow-400/24 hover:text-white'
                          )}
                        >
                          <Icon size={15} />
                          <span>{section.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-8 sm:space-y-10">
                  {visibleBuffets.map((pkg, packageIndex) => (
                    <div
                      key={pkg.id}
                      id={packageAnchorId(pkg.id)}
                      className="space-y-5 rounded-[34px] border border-white/10 bg-white/[0.02] p-3 sm:p-4"
                    >
                      <div className="rounded-[28px] border border-white/10 bg-black/25 p-4 sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="max-w-2xl">
                            <p className="text-xs uppercase tracking-[0.24em] text-yellow-300/74">
                              {pkg.label}
                            </p>
                            <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                              {pkg.name}
                            </h3>
                            <p className={cn('mt-3 text-sm text-white/68', isMobile ? 'leading-6' : 'leading-7')}>
                              {pkg.description}
                            </p>
                          </div>
                          {!isMobile && (
                            <button
                              type="button"
                              onClick={() =>
                                openImage({
                                  src: pkg.brochureImage,
                                  title: pkg.name,
                                  caption: pkg.description,
                                })
                              }
                              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-yellow-400/30 hover:bg-white/10"
                            >
                              <ImageIcon size={16} />
                              <span>{content.openPreview}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-5 sm:space-y-6">
                        {(isMobile
                          ? pkg.sections.filter((section) => section.id === activeSection.id)
                          : pkg.sections
                        ).map((section, index) => (
                          <AnimatedSection key={`${pkg.id}-${section.id}`} delay={(packageIndex * 0.04) + (index * 0.03)}>
                            <MenuSectionCard
                              section={section}
                              packageId={pkg.id}
                              packageName={pkg.name}
                              copy={content}
                              isActive={activeBuffetId === pkg.id && activeSectionId === section.id}
                              onPreview={openImage}
                            />
                          </AnimatedSection>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section id="dessert-showcase" className="menu-topography bg-[#101010] py-12 sm:py-16">
        <div className="menu-shell-width">
          <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-yellow-300">
              <Candy size={16} />
              <span>{content.dessertEyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{content.dessertTitle}</h2>
            <p className="mt-4 text-white/66 sm:text-lg">{content.dessertDescription}</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/45">
              {sectionCardCopy.previewHint}
            </p>
          </AnimatedSection>

          <div className="space-y-5">
            <div className="menu-nav-shell relative z-10 rounded-[26px] border border-white/10 bg-[#0a0a0a]/92 p-3 backdrop-blur-2xl md:sticky md:top-[136px] lg:top-[160px]">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-yellow-300">
                  <Candy size={15} />
                  <span>{content.selectedLevel}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openImage({
                      src: dessertBuffetLevels[0].brochureImage,
                      title: content.previewsTitle,
                      caption: content.previewsDescription,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-yellow-400/30 hover:bg-white/10"
                >
                  <ImageIcon size={16} />
                  <span>{content.openPreview}</span>
                </button>
              </div>

              <div
                className={cn(
                  isMobile
                    ? 'menu-nav-scroll flex gap-2 overflow-x-auto pb-1'
                    : 'menu-nav-scroll flex gap-3 overflow-x-auto pb-1'
                )}
              >
                {dessertBuffetLevels.map((level) => (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => jumpToDessert(level.id)}
                    className={cn(
                      'menu-nav-pill inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm transition-all',
                      isMobile ? 'min-w-max justify-center' : 'min-w-max',
                      activeDessertId === level.id
                        ? 'border-yellow-400 bg-yellow-400 text-[#111111]'
                        : 'border-white/10 bg-white/5 text-white/72 hover:border-yellow-400/24 hover:text-white'
                    )}
                  >
                    <Candy size={15} />
                    <span>{level.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {visibleDessertLevels.map((level, index) => (
                <AnimatedSection key={level.id} delay={index * 0.04}>
                  <DessertLevelCard
                    level={level}
                    levels={dessertBuffetLevels}
                    copy={content}
                    isActive={activeDessertId === level.id}
                    isSelectedInCart={cart.dessertLevel?.id === level.id}
                    onSelect={selectDessertLevel}
                    onPreview={openImage}
                  />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="trays-section" className="menu-topography bg-[#0B0B0B] py-12 sm:py-16">
        <div className="menu-shell-width">
          <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <Sparkles size={16} />
              <span>{content.traysEyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{content.traysTitle}</h2>
            <p className="mt-4 text-white/66 sm:text-lg">{content.traysDescription}</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/45">
              {sectionCardCopy.previewHint}
            </p>
          </AnimatedSection>

          <div className="menu-nav-shell relative z-10 mb-8 rounded-[26px] border border-white/10 bg-[#0a0a0a]/92 p-3 backdrop-blur-2xl md:sticky md:top-[136px] lg:top-[160px]">
            <div className={cn(isMobile ? 'grid grid-cols-3 gap-2' : 'flex flex-wrap justify-center gap-3')}>
              {[
                { id: 'all', label: content.filterAll },
                { id: 'sweet', label: content.filterSweet },
                { id: 'savory', label: content.filterSavory },
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setTrayFilter(filter.id as 'all' | 'sweet' | 'savory')}
                  className={cn(
                    'rounded-full border px-5 py-3 text-sm font-medium transition-all',
                    isMobile && 'px-3 py-2.5 text-[13px]',
                    trayFilter === filter.id
                      ? 'border-yellow-400 bg-yellow-400 text-[#111111]'
                      : 'border-white/10 bg-white/5 text-white/72 hover:border-yellow-400/24 hover:text-white'
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredTrays.map((tray, index) => {
              const trayInCart = cart.trays.find((item) => item.id === tray.id);

              return (
                <AnimatedSection key={tray.id} delay={index * 0.04}>
                  <div className="menu-item-panel group relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] text-right shadow-[0_28px_70px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:-translate-y-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        openImage({
                          src: tray.image,
                          title: tray.name,
                          caption: tray.note,
                        })
                      }
                      className="relative block w-full text-right"
                    >
                      <div className="media-sheen absolute inset-0 z-10" />
                      <div className={getMenuMediaFrameClassName(tray.image, 'relative')}>
                        <img
                          src={tray.image}
                          alt={tray.name}
                          className={getMenuMediaImageClassName(
                            tray.image,
                            'transition-transform duration-700 group-hover:scale-[1.04]'
                          )}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                          <div className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
                            {tray.category === 'sweet' ? content.sweetLabel : content.savoryLabel}
                          </div>
                          {trayInCart && (
                            <div className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200 backdrop-blur-md">
                              {content.cart.added} x{trayInCart.quantity}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-2xl font-semibold text-white">{tray.name}</h3>
                          <p className="mt-2 text-sm leading-7 text-white/66">{tray.note}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openImage({
                              src: tray.image,
                              title: tray.name,
                              caption: tray.note,
                            })
                          }
                          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition group-hover:bg-yellow-400 group-hover:text-[#111111]"
                        >
                          <ArrowUpRight size={18} />
                        </button>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-[20px] border border-white/10 bg-black/15 px-4 py-3">
                          <p className="text-sm text-white/45">{content.priceLabel}</p>
                          <div className="mt-1 text-2xl font-bold gold-text">{tray.price}</div>
                        </div>
                        <div className="rounded-[20px] border border-white/10 bg-black/15 px-4 py-3">
                          <p className="text-sm text-white/45">{content.countLabel}</p>
                          <div className="mt-1 text-lg font-semibold text-white">{tray.count}</div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => addTrayToCart(tray)}
                        className={cn(
                          'mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all',
                          trayInCart
                            ? 'border border-yellow-400/30 bg-yellow-400/10 text-yellow-200 hover:border-yellow-400/50'
                            : 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#111111] hover:from-yellow-400 hover:to-yellow-500'
                        )}
                      >
                        {trayInCart ? <Check size={16} /> : <Plus size={16} />}
                        <span>{content.cart.addTray}</span>
                      </button>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section id="bundles-section" className="menu-topography bg-[#111111] py-12 sm:py-16">
        <div className="menu-shell-width">
          <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-yellow-300">
              <Users size={16} />
              <span>{content.bundlesEyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{content.bundlesTitle}</h2>
            <p className="mt-4 text-white/66 sm:text-lg">{content.bundlesDescription}</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/45">
              {sectionCardCopy.previewHint}
            </p>
          </AnimatedSection>

          <div className="grid gap-6 lg:grid-cols-3">
            {millerBundles.map((bundle, index) => {
              const bundleInCart = cart.bundles.find((item) => item.id === bundle.id);

              return (
                <AnimatedSection key={bundle.id} delay={index * 0.06}>
                  <div className="menu-glass-card group h-full rounded-[32px] border border-white/10 bg-white/[0.04] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.32)]">
                    <button
                      type="button"
                      onClick={() =>
                        openImage({
                          src: bundle.image,
                          title: bundle.title,
                          caption: bundle.note,
                        })
                      }
                      className="group relative block overflow-hidden rounded-[26px]"
                    >
                      <div className="media-sheen absolute inset-0 z-10" />
                      <div className={getMenuMediaFrameClassName(bundle.image, 'rounded-[26px]')}>
                        <img
                          src={bundle.image}
                          alt={bundle.title}
                          className={getMenuMediaImageClassName(
                            bundle.image,
                            'transition-transform duration-700 group-hover:scale-[1.01]'
                          )}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                      {bundleInCart && (
                        <div className="absolute left-4 top-4 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200 backdrop-blur-md">
                          {content.cart.added} x{bundleInCart.quantity}
                        </div>
                      )}
                    </button>

                    <div className="px-2 pb-2 pt-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-yellow-300/72">
                            {bundle.trayCount}
                          </p>
                          <h3 className="mt-2 text-2xl font-semibold text-white">{bundle.title}</h3>
                          <p className="mt-2 text-sm text-white/56">{bundle.people}</p>
                        </div>
                        <div className="rounded-[20px] border border-yellow-400/18 bg-yellow-400/10 px-4 py-3 text-center">
                          <p className="text-xs text-yellow-100/75">{content.priceLabel}</p>
                          <div className="mt-1 text-3xl font-bold gold-text">{bundle.price}</div>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-7 text-white/66">{bundle.note}</p>

                      <div className="mt-5 rounded-[24px] border border-white/10 bg-black/15 p-4">
                        <p className="mb-3 text-sm font-medium text-yellow-300">{content.includesLabel}</p>
                        <div className="grid gap-2">
                          {bundle.items.map((item) => (
                            <div
                              key={item}
                              className="rounded-[18px] border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white/74"
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => addBundleToCart(bundle)}
                        className={cn(
                          'mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all',
                          bundleInCart
                            ? 'border border-yellow-400/30 bg-yellow-400/10 text-yellow-200 hover:border-yellow-400/50'
                            : 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#111111] hover:from-yellow-400 hover:to-yellow-500'
                        )}
                      >
                        {bundleInCart ? <Check size={16} /> : <Plus size={16} />}
                        <span>{content.cart.addBundle}</span>
                      </button>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="menu-topography bg-[#0C0C0C] py-12 sm:py-16">
        <div className="menu-shell-width">
          <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
              <ImageIcon size={16} />
              <span>{content.previewsEyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{content.previewsTitle}</h2>
            <p className="mt-4 text-white/66 sm:text-lg">{content.previewsDescription}</p>
          </AnimatedSection>

          {isMobile ? (
            <AnimatedSection>
              <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-5 text-center">
                <p className="text-sm leading-7 text-white/66">{content.previewsDescription}</p>
                <div className="mt-5 grid gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openImage({
                        src: menuPreviewPages[0].image,
                        title: menuPreviewPages[0].title,
                        caption: menuPreviewPages[0].caption,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-yellow-400/30 hover:bg-white/10"
                  >
                    <ImageIcon size={16} />
                    <span>{content.openPreview}</span>
                  </button>
                  <Link
                    to="/menu-brochure"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-yellow-400/30 hover:bg-white/10"
                  >
                    <ScrollText size={16} />
                    <span>{content.heroBrochure}</span>
                  </Link>
                  <Link
                    to="/miller-menu"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-5 py-3 text-sm font-semibold text-yellow-100 transition hover:border-yellow-400/45 hover:bg-yellow-400/15"
                  >
                    <FileText size={16} />
                    <span>{content.pdfLabel}</span>
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <AnimatedSection>
                <Link
                  to="/menu-brochure"
                  className="menu-item-panel group relative block overflow-hidden rounded-[30px] border border-yellow-400/18 bg-[linear-gradient(180deg,rgba(250,204,21,0.08),rgba(255,255,255,0.02))] p-6 text-right shadow-[0_26px_70px_rgba(0,0,0,0.28)]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.12),transparent_44%)] opacity-90" />
                  <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-3 py-1.5 text-xs text-yellow-200">
                          <ScrollText size={14} />
                          <span>{content.heroBrochure}</span>
                        </div>
                        <h3 className="mt-4 text-2xl font-semibold text-white">{content.brochurePageTitle}</h3>
                        <p className="mt-3 text-sm leading-7 text-white/66">
                          {content.brochurePageDescription}
                        </p>
                      </div>
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition group-hover:bg-yellow-400 group-hover:text-[#111111]">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 text-sm text-yellow-300">
                      <span>{content.brochurePageCta}</span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
              {menuPreviewPages.map((page, index) => (
                <AnimatedSection key={page.id} delay={index * 0.05}>
                  <button
                    type="button"
                    onClick={() =>
                      openImage({
                        src: page.image,
                        title: page.title,
                        caption: page.caption,
                      })
                    }
                    className="menu-item-panel group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] text-right shadow-[0_26px_70px_rgba(0,0,0,0.28)]"
                  >
                    <div className="media-sheen absolute inset-0 z-10" />
                    <div className={getMenuMediaFrameClassName(page.image, 'relative')}>
                      <img
                        src={page.image}
                        alt={page.title}
                        className={getMenuMediaImageClassName(
                          page.image,
                          'transition-transform duration-700 group-hover:scale-[1.01]'
                        )}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-semibold text-white">{page.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-white/66">{page.caption}</p>
                        </div>
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition group-hover:bg-yellow-400 group-hover:text-[#111111]">
                          <ImageIcon size={18} />
                        </div>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-2 text-sm text-yellow-300">
                        <span>{content.openPreview}</span>
                      </div>
                    </div>
                  </button>
                </AnimatedSection>
              ))}
            </div>
          )}

          <div className="mt-10 rounded-[30px] border border-white/10 bg-white/[0.04] px-5 py-5 text-sm leading-7 text-white/65 backdrop-blur-md sm:px-6">
            {content.note}
          </div>
        </div>
      </section>

      <section className="menu-topography bg-[#111111] py-14 sm:py-16">
        <div className="menu-shell-width menu-shell-width--compact flex flex-col items-center gap-4 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{content.ctaTitle}</h2>
            <p className="mt-3 max-w-2xl text-white/66">{content.ctaDescription}</p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={openCartPage}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-6 py-3.5 font-semibold text-yellow-100 transition hover:border-yellow-400/45 hover:bg-yellow-400/15"
              >
                <ShoppingBag size={18} />
                <span>{content.cart.openLabel}</span>
              </button>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3.5 font-semibold text-[#111111] transition hover:from-yellow-400 hover:to-yellow-500"
              >
                <ArrowUpRight size={18} />
                <span>{content.bookingLabel}</span>
              </Link>
              <Link
                to="/miller-menu"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-yellow-400/30 hover:bg-white/10"
              >
                <FileText size={18} />
                <span>{content.pdfLabel}</span>
              </Link>
              <a
                href="tel:0553335623"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-yellow-400/30 hover:bg-white/10"
              >
                <Phone size={18} />
                <span>{content.callLabel}</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <button
        type="button"
        onClick={isMobile ? openCartPage : () => setIsCartOpen(true)}
        className={cn(
          'fixed z-50 inline-flex items-center text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-yellow-400/40 hover:bg-[#111111]',
          isMobile
            ? 'bottom-4 left-4 right-4 justify-between rounded-[24px] border border-yellow-400/20 bg-[#0b0b0b]/95 px-4 py-3'
            : 'bottom-6 right-6 gap-3 rounded-full border border-yellow-400/20 bg-[#0b0b0b]/90 px-5 py-3 sm:bottom-8 sm:right-8'
        )}
      >
        <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#111111]">
          <ShoppingBag size={19} />
          {cartItemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-[#111111]">
              {cartItemCount}
            </span>
          )}
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold text-white">{content.cart.openLabel}</div>
          <div className="text-xs text-white/55">
            {cartItemCount} {isEnglish ? 'items ready to send' : 'عنصر جاهز للإرسال'}
          </div>
        </div>
      </button>

      {isMobile ? (
        <Drawer open={isCartOpen} onOpenChange={setIsCartOpen}>
          <DrawerContent className="flex h-[88vh] max-h-[88vh] overflow-hidden border-white/10 bg-[#0B0B0B]">
            <DrawerHeader className="border-b border-white/10 text-right">
              <DrawerTitle className="text-xl text-white">{content.cart.title}</DrawerTitle>
              <DrawerDescription className="text-white/60">
                {content.cart.description}
              </DrawerDescription>
            </DrawerHeader>
            {cartPanelBody}
          </DrawerContent>
        </Drawer>
      ) : (
        <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
          <SheetContent
            side={isEnglish ? 'right' : 'left'}
            className="w-full max-w-xl border-white/10 bg-[#0B0B0B] p-0 text-right text-white sm:max-w-xl"
          >
            <SheetHeader className="border-b border-white/10 text-right">
              <SheetTitle className="text-xl text-white">{content.cart.title}</SheetTitle>
              <SheetDescription className="text-white/60">
                {content.cart.description}
              </SheetDescription>
            </SheetHeader>
            {cartPanelBody}
          </SheetContent>
        </Sheet>
      )}

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-h-[94vh] max-w-[calc(100%-1rem)] overflow-hidden border-yellow-400/20 bg-black/95 p-0 sm:max-w-6xl">
          {selectedImage && (
            <div className="flex max-h-[94vh] flex-col bg-black">
              <div className="flex min-h-0 flex-1 items-center justify-center bg-[#050505] px-2 py-2 sm:px-4 sm:py-4">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-h-[74vh] w-full object-contain sm:max-h-[82vh]"
                />
              </div>
              <div className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(12,12,12,0.94),rgba(6,6,6,0.98))] px-4 py-4 sm:px-6 sm:py-5">
                <h3 className="text-2xl font-semibold text-white">{selectedImage.title}</h3>
                {selectedImage.caption && (
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-white/70">
                    {selectedImage.caption}
                  </p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-6xl border-yellow-400/20 bg-black/95 p-0">
          {selectedVideo && (
            <div className="relative">
              <video
                src={selectedVideo}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="max-h-[82vh] w-full"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-white/75 backdrop-blur-md">
                <Play size={16} className="fill-current" />
                {content.videoPlayback}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={cn(
            'fixed z-50 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400 text-[#111111] shadow-2xl transition-all hover:scale-110 active:scale-95',
            isMobile ? 'bottom-[6.5rem] right-4' : 'bottom-8 left-8'
          )}
        >
          <ArrowUpRight size={24} className="-rotate-45" />
        </button>
      )}
    </div>
  );
};

export default Menu;
