import { getLocale } from './locale';

export const MENU_WHATSAPP_NUMBER = '966553335623';

export type MenuCartItemType = 'buffet-package' | 'dessert-level' | 'tray' | 'bundle';

export type OrderCustomerInfo = {
  name: string;
  phone: string;
  email: string;
  notes: string;
};

type BaseCartItem = {
  id: string;
  name: string;
  type: MenuCartItemType;
};

export type BuffetPackageCartItem = BaseCartItem & {
  type: 'buffet-package';
  description?: string;
};

export type DessertLevelCartItem = BaseCartItem & {
  type: 'dessert-level';
  summary?: string;
};

export type TrayCartItem = BaseCartItem & {
  type: 'tray';
  quantity: number;
  price?: string;
  countLabel?: string;
  note?: string;
};

export type BundleCartItem = BaseCartItem & {
  type: 'bundle';
  quantity: number;
  price?: string;
  people?: string;
  trayCount?: string;
  items?: string[];
  note?: string;
};

export type MenuCartItem =
  | BuffetPackageCartItem
  | DessertLevelCartItem
  | TrayCartItem
  | BundleCartItem;

export type MenuCartState = {
  buffetPackage?: BuffetPackageCartItem;
  dessertLevel?: DessertLevelCartItem;
  trays: TrayCartItem[];
  bundles: BundleCartItem[];
};

type BuildMenuOrderMessageParams = {
  language?: string;
  customer: OrderCustomerInfo;
  cart: MenuCartState;
};

const formatPrice = (price: string | undefined, language: 'ar' | 'en') => {
  if (!price) {
    return language === 'ar' ? 'حسب الطلب' : 'Custom quote';
  }

  return language === 'ar' ? `${price} ر.س` : `${price} SAR`;
};

export const countMenuCartItems = (cart: MenuCartState) =>
  (cart.buffetPackage ? 1 : 0) +
  (cart.dessertLevel ? 1 : 0) +
  cart.trays.reduce((total, item) => total + item.quantity, 0) +
  cart.bundles.reduce((total, item) => total + item.quantity, 0);

export const buildMenuOrderMessage = ({
  language,
  customer,
  cart,
}: BuildMenuOrderMessageParams) => {
  const locale = getLocale(language);
  const isArabic = locale === 'ar';
  const lines: string[] = [];

  lines.push(isArabic ? 'طلب جديد من المنيو' : 'New menu order request');
  lines.push('');
  lines.push(isArabic ? 'بيانات العميل:' : 'Customer details:');
  lines.push(`${isArabic ? 'الاسم' : 'Name'}: ${customer.name.trim()}`);
  lines.push(`${isArabic ? 'الجوال' : 'Phone'}: ${customer.phone.trim()}`);
  if (customer.email.trim()) {
    lines.push(`${isArabic ? 'الإيميل' : 'Email'}: ${customer.email.trim()}`);
  }

  if (customer.notes.trim()) {
    lines.push(`${isArabic ? 'الملاحظات' : 'Notes'}: ${customer.notes.trim()}`);
  }

  if (cart.buffetPackage) {
    lines.push('');
    lines.push(isArabic ? 'البوفيه الرئيسي:' : 'Main buffet:');
    lines.push(`- ${cart.buffetPackage.name}`);
    if (cart.buffetPackage.description) {
      lines.push(
        `  ${isArabic ? 'التفصيل' : 'Details'}: ${cart.buffetPackage.description}`
      );
    }
    lines.push(`  ${isArabic ? 'السعر' : 'Price'}: ${formatPrice(undefined, locale)}`);
  }

  if (cart.dessertLevel) {
    lines.push('');
    lines.push(isArabic ? 'بوفيه الحلى:' : 'Dessert buffet:');
    lines.push(`- ${cart.dessertLevel.name}`);
    if (cart.dessertLevel.summary) {
      lines.push(`  ${isArabic ? 'التفصيل' : 'Details'}: ${cart.dessertLevel.summary}`);
    }
    lines.push(`  ${isArabic ? 'السعر' : 'Price'}: ${formatPrice(undefined, locale)}`);
  }

  if (cart.trays.length > 0) {
    lines.push('');
    lines.push(isArabic ? 'صواني Miller:' : 'Miller trays:');
    cart.trays.forEach((item) => {
      lines.push(
        `- ${item.name} x${item.quantity} | ${isArabic ? 'السعر' : 'Price'}: ${formatPrice(
          item.price,
          locale
        )}`
      );
      if (item.countLabel) {
        lines.push(`  ${isArabic ? 'العدد' : 'Count'}: ${item.countLabel}`);
      }
      if (item.note) {
        lines.push(`  ${isArabic ? 'ملاحظة الصنف' : 'Item note'}: ${item.note}`);
      }
    });
  }

  if (cart.bundles.length > 0) {
    lines.push('');
    lines.push(isArabic ? 'التجميعات الجاهزة:' : 'Ready bundles:');
    cart.bundles.forEach((item) => {
      lines.push(
        `- ${item.name} x${item.quantity} | ${isArabic ? 'السعر' : 'Price'}: ${formatPrice(
          item.price,
          locale
        )}`
      );
      if (item.people) {
        lines.push(`  ${isArabic ? 'الفئة' : 'Audience'}: ${item.people}`);
      }
      if (item.trayCount) {
        lines.push(`  ${isArabic ? 'عدد الصواني' : 'Tray count'}: ${item.trayCount}`);
      }
      if (item.items?.length) {
        lines.push(`  ${isArabic ? 'تشمل' : 'Includes'}: ${item.items.join('، ')}`);
      }
    });
  }

  return lines.join('\n');
};
