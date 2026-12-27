import { getLocale } from '../lib/locale';

export type LocalizedText = {
  ar: string;
  en: string;
};

export type MenuItem = {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  image?: string;
  badge?: LocalizedText;
  featured?: boolean;
  tags?: LocalizedText[];
};

export type MenuSection = {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  coverImage?: string;
  items: MenuItem[];
};

export type BuffetPackage = {
  id: 'silver' | 'gold';
  name: LocalizedText;
  label: LocalizedText;
  description: LocalizedText;
  brochureImage: string;
  highlights: LocalizedText[];
  sections: MenuSection[];
};

export type DessertBuffetLevel = {
  id: 'level-1' | 'level-2' | 'level-3';
  name: LocalizedText;
  summary: LocalizedText;
  items: MenuItem[];
  note: LocalizedText;
  brochureImage: string;
  coverImage?: string;
  spotlightIds?: string[];
};

export type MillerTray = {
  id: string;
  name: LocalizedText;
  price: string;
  count: LocalizedText;
  image: string;
  category: 'sweet' | 'savory';
  note: LocalizedText;
};

export type MillerBundle = {
  id: '120' | '160' | '200';
  title: LocalizedText;
  people: LocalizedText;
  trayCount: LocalizedText;
  price: string;
  image: string;
  items: LocalizedText[];
  note: LocalizedText;
};

export type MenuPreviewPage = {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
};

export type ResolvedMenuItem = {
  id: string;
  name: string;
  description?: string;
  image?: string;
  badge?: string;
  featured?: boolean;
  tags?: string[];
};

export type ResolvedMenuSection = {
  id: string;
  title: string;
  summary: string;
  coverImage?: string;
  items: ResolvedMenuItem[];
};

export type ResolvedBuffetPackage = {
  id: BuffetPackage['id'];
  name: string;
  label: string;
  description: string;
  brochureImage: string;
  highlights: string[];
  sections: ResolvedMenuSection[];
};

export type ResolvedDessertBuffetLevel = {
  id: DessertBuffetLevel['id'];
  name: string;
  summary: string;
  items: ResolvedMenuItem[];
  note: string;
  brochureImage: string;
  coverImage?: string;
  spotlightIds?: string[];
};

export type ResolvedMillerTray = {
  id: string;
  name: string;
  price: string;
  count: string;
  image: string;
  category: 'sweet' | 'savory';
  note: string;
};

export type ResolvedMillerBundle = {
  id: MillerBundle['id'];
  title: string;
  people: string;
  trayCount: string;
  price: string;
  image: string;
  items: string[];
  note: string;
};

export type ResolvedMenuPreviewPage = {
  id: string;
  title: string;
  caption: string;
  image: string;
};

const text = (ar: string, en: string): LocalizedText => ({ ar, en });

const resolveText = (value: LocalizedText, language?: string) => value[getLocale(language)];

const crops = {
  silverDesserts: '/images/menu-items/crops/silver-desserts.jpg',
  silverHot: '/images/menu-items/crops/silver-hot.jpg',
  silverPastries: '/images/menu-items/crops/silver-pastries.jpg',
  silverHospitality: '/images/menu-items/crops/silver-hospitality.jpg',
  goldGrill: '/images/menu-items/crops/gold-grill.jpg',
  goldBiryani: '/images/menu-items/crops/gold-biryani.jpg',
  goldSalad: '/images/menu-items/crops/gold-salad.jpg',
  goldSavory: '/images/menu-items/crops/gold-savory.jpg',
  goldPastries: '/images/menu-items/crops/gold-pastries.jpg',
  dessertLevel1: '/images/menu-items/crops/dessert-level-1.jpg',
  dessertLevel2: '/images/menu-items/crops/dessert-level-2.jpg',
  dessertLevel3: '/images/menu-items/crops/dessert-level-3.jpg',
  trays: {
    stuffedDates: '/images/menu-items/crops/tray-stuffed-dates.jpg',
    nameChocolate: '/images/menu-items/crops/tray-name-chocolate.jpg',
    cheesecakeCups: '/images/menu-items/crops/tray-cheesecake-cups.jpg',
    openChocolate: '/images/menu-items/crops/tray-open-chocolate.jpg',
    wrappedChocolate: '/images/menu-items/crops/tray-wrapped-chocolate.jpg',
    cupcake: '/images/menu-items/crops/tray-cupcake.jpg',
    miniCheesecake: '/images/menu-items/crops/tray-mini-cheesecake.jpg',
    mixedTart: '/images/menu-items/crops/tray-mixed-tart.jpg',
    frenchTruffle: '/images/menu-items/crops/tray-french-truffle.jpg',
    grapeLeavesKibbeh: '/images/menu-items/crops/tray-grape-leaves-kibbeh.jpg',
    puffPastryTart: '/images/menu-items/crops/tray-puff-pastry-tart.jpg',
    canapeTray: '/images/menu-items/crops/tray-canape-tray.jpg',
    miniTortilla: '/images/menu-items/crops/tray-mini-tortilla.jpg',
    miniShawarma: '/images/menu-items/crops/tray-mini-shawarma.jpg',
  },
};

const itemNameEnglish: Record<string, string> = {
  'حمص بالطحينة': 'Hummus with Tahini',
  متبل: 'Moutabal',
  'بابا غنوج': 'Baba Ghanoush',
  'ورق عنب': 'Stuffed Grape Leaves',
  'فتوش ميدا': 'Mida Fattoush',
  'مخللات مشكلة مع الزيتون الأسود': 'Assorted Pickles with Black Olives',
  محمرة: 'Muhammara',
  'زبادي بالخيار': 'Cucumber Yogurt',
  'سلطة الروكا': 'Rocket Salad',
  تبولة: 'Tabbouleh',
  'سلطة روسية': 'Russian Salad',
  'سلطة نيسواز': 'Nicoise Salad',
  'سلطة الذرة مع الفطر': 'Corn and Mushroom Salad',
  'سلطة بالدجاج والمايونيز': 'Chicken and Mayonnaise Salad',
  'سلطة أرمنية': 'Armenian Salad',
  'سلطة يونانية': 'Greek Salad',
  'سلطة شيف': 'Chef Salad',
  'سلطة الشمندر': 'Beetroot Salad',
  'سلطة فرنسية': 'French Salad',
  'سلطة بطاطس': 'Potato Salad',
  'كبة مقلية': 'Fried Kibbeh',
  'سمبوسك باللحم': 'Meat Sambousek',
  'ميني بيتزا': 'Mini Pizza',
  'فطائر بالجبنة': 'Cheese Pastries',
  'فطائر بالزعتر': 'Zaatar Pastries',
  'فطائر سبانخ': 'Spinach Pastries',
  'جمبري مقلي': 'Fried Shrimp',
  'سمك فيليه بانيه': 'Breaded Fish Fillet',
  'مشويات مشكلة': 'Mixed Grill',
  أوصال: 'Grilled Lamb Cubes',
  'شيش طاووق': 'Shish Tawook',
  'لازانيا بولونيز': 'Lasagna Bolognese',
  'مكرونة مشكلة': 'Assorted Pasta',
  'أرز بالبازلاء والمكسرات': 'Rice with Peas and Nuts',
  'صيادية سمك': 'Sayadiyah Fish Rice',
  'خضار مشكل مع الأوصال': 'Mixed Vegetables with Lamb Cubes',
  'لحم مع صلصة الفلفل على الطريقة الصينية': 'Beef with Chinese Pepper Sauce',
  'دجاج محمر بالفرن': 'Oven-Roasted Chicken',
  'أرز شعيرية': 'Vermicelli Rice',
  'إسكالوب بانيه': 'Breaded Escalope',
  'فيتوتشيني ألفريدو بالكريمة': 'Creamy Fettuccine Alfredo',
  'برياني دجاج': 'Chicken Biryani',
  'شيش كباب': 'Shish Kebab',
  'مكرونة بشاميل': 'Pasta Bechamel',
  'دجاج إيطالي': 'Italian Chicken',
  'هرم من فاكهة الموسم الطازجة': 'Seasonal Fresh Fruit Pyramid',
  'مشروبات غازية': 'Soft Drinks',
  مياه: 'Water',
  'حمص يوناني': 'Greek Hummus',
  فتوش: 'Fattoush',
  'مخللات مشكلة': 'Assorted Pickles',
  'مسقعة باذنجان': 'Eggplant Moussaka',
  'سلطة روكا بالجبنة': 'Rocket Salad with Cheese',
  'سلطة الذرة مع المايونيز': 'Corn Salad with Mayonnaise',
  'سلطة بالدجاج': 'Chicken Salad',
  'سلطة الفصول الأربعة': 'Four Seasons Salad',
  'سلطة الفاصوليا الحمراء': 'Red Bean Salad',
  'سلطة الجمبري': 'Shrimp Salad',
  'سلطة خضروات الموسم': 'Seasonal Vegetable Salad',
  'مراية لحوم باردة': 'Cold Cuts Platter',
  'ثمار البحر مع الأرز "باييلا"': 'Seafood Paella Rice',
  'سمك مقلي مع الصلصة': 'Fried Fish with Sauce',
  كباب: 'Kebab',
  'محاشي مشكلة': 'Assorted Stuffed Vegetables',
  'سمكة حارة': 'Spicy Fish',
  'أرز مكسيكي': 'Mexican Rice',
  'بامية بالأوصال': 'Okra with Lamb Cubes',
  'دجاج تندوري مشوي على الفحم': 'Charcoal-Grilled Tandoori Chicken',
  'تورتة كيوي': 'Kiwi Cake',
  'تورتة فواكه': 'Fruit Cake',
  'تورتة فراولة': 'Strawberry Cake',
  'تورتة شوكولاتة': 'Chocolate Cake',
  مهلبية: 'Muhallabia',
  'موس شوكولاتة': 'Chocolate Mousse',
  'تورتة خوخ': 'Peach Cake',
  'تورتة بلاك فورست': 'Black Forest Cake',
  'كنافة بالقشطة': 'Kunafa with Cream',
  'بسبوسة باللوز': 'Basbousa with Almonds',
  'تشكيلة حلويات فرنسية متنوعة': 'Assorted French Pastries',
  'كريم كراميل': 'Creme Caramel',
  جلي: 'Jelly',
  كاسترد: 'Custard',
  'تورتة موكا': 'Mocha Cake',
  'تارت فراولة': 'Strawberry Tart',
  'أم علي': 'Om Ali',
  'بسـبوسة بالقشطة': 'Basbousa with Cream',
  'تورتات مشكلة': 'Assorted Cakes',
  سواريه: 'Petits Fours',
  'بلح الشام': 'Luqaimat Choux',
  'كاسات كنافة': 'Kunafa Cups',
  'كاسات بسبوسة': 'Basbousa Cups',
  'تمر محشي': 'Stuffed Dates',
  'شوكلاد بالأسماء': 'Personalized Chocolates',
  'كاسات تشيز': 'Cheesecake Cups',
  'شوكلاد مكشوف': 'Open Chocolate Selection',
  'شوكلاد مغلف': 'Wrapped Chocolate Selection',
  'كب كيك': 'Cupcakes',
  'ميني تشيز كيك': 'Mini Cheesecakes',
  'تارت مشكل': 'Assorted Tart Selection',
  'ترافل فرنسي': 'French Truffles',
  'ورق عنب وكبة': 'Grape Leaves and Kibbeh Tray',
  'تارت بف باستري': 'Puff Pastry Tartlets',
  'صحن كنابية': 'Canape Tray',
  'ميني تورتيلا': 'Mini Tortilla Bites',
  'ميني شاورما': 'Mini Shawarma Rolls',
};

const badgeEnglish: Record<string, string> = {
  'ركن بارد': 'Cold Station',
  'سلطة مميزة': 'Signature Salad',
  'اختيار شيف': "Chef's Choice",
  'سلطة خضراء': 'Green Salad',
  'موالح راقية': 'Premium Savory',
  مخبوزات: 'Baked Bites',
  'طبق بارز': 'Spotlight Dish',
  'الأكثر طلباً': 'Most Requested',
  مشويات: 'Grill',
  'طبق رئيسي': 'Main Course',
  'طبق فاخر': 'Luxury Dish',
  بحري: 'Seafood',
  'حلو كلاسيكي': 'Classic Dessert',
  شرقي: 'Oriental Dessert',
  تورتة: 'Cake',
  فرنسي: 'French Pastry',
  'شرقي دافئ': 'Warm Oriental Dessert',
  بارد: 'Chilled',
  'عرض فاخر': 'Premium Presentation',
  'تقديم فردي': 'Individual Serve',
  'فواكه طازجة': 'Fresh Fruit',
  مشروبات: 'Beverages',
  أساسي: 'Essential',
  حلويات: 'Desserts',
  'قائمة أولى': 'Level One',
  'قائمة ثانية': 'Level Two',
  'قائمة ثالثة': 'Level Three',
  سلطة: 'Salad',
  معجنات: 'Pastries',
  ساخن: 'Hot Dish',
  فواكه: 'Fruit',
};

const tagEnglish: Record<string, string> = {
  منعشة: 'Refreshing',
  خفيفة: 'Light',
  مقرمش: 'Crisp',
  'مناسب للاستقبال': 'Great for reception',
  محبوبة: 'Guest favorite',
  'مناسبة للتوزيع': 'Easy to pass',
  بحري: 'Seafood',
  ساخن: 'Hot',
  مشاوي: 'Grilled',
  'مناسب للمناسبات الكبيرة': 'Ideal for large events',
  أرز: 'Rice',
  'طبق غني': 'Hearty dish',
  كلاسيكي: 'Classic',
  محبوب: 'Well loved',
  شرقي: 'Oriental',
  ذهبي: 'Golden finish',
};

const itemDescriptionEnglish: Record<string, string> = {
  'حمص بالطحينة': 'A classic cold starter with a soft Levantine profile that opens the hospitality station elegantly.',
  متبل: 'A creamy, balanced dip that rounds out the appetizer selection with a smooth finish.',
  'سلطة يونانية': 'A bright and refreshing salad with clean colors and a polished presentation on the buffet line.',
  'سلطة روكا بالجبنة': 'A refined green mix that adds visual contrast and a crowd-pleasing flavor to the salad station.',
  'سلطة الروكا': 'A lighter option that refreshes the buffet flow and balances richer hot dishes.',
  'كبة مقلية': 'A practical and desirable savory bite that works beautifully for open buffet service and reception tables.',
  'ميني بيتزا': 'One of the most visually inviting pastry items and an easy option for smooth guest service.',
  'فطائر بالجبنة': 'A soft, familiar pastry that adds warmth and comfort to the baked selection.',
  'فطائر بالزعتر': 'A classic flavor that gives the pastry corner a familiar oriental identity.',
  'فطائر سبانخ': 'A balanced vegetarian option that keeps the pastry section varied and appealing.',
  'جمبري مقلي': 'A standout seafood dish that instantly elevates the hot buffet once it appears on the table.',
  'مشويات مشكلة': 'The strongest signature in the hot dishes section, with a rich and appetizing grilled presentation.',
  كباب: 'A dependable and popular grill choice that strengthens the live-grill impression of the buffet.',
  أوصال: 'A rich meat cut that adds depth and weight to the hot dishes line.',
  'شيش طاووق': 'A lighter grilled option that balances the heavier meat dishes with a familiar favorite.',
  'برياني دجاج': 'A colorful rice presentation with layered spices that draws attention immediately on the buffet.',
  'ثمار البحر مع الأرز "باييلا"': 'A premium seafood option that adds wider variety and a more elevated impression to the menu.',
  'سمك فيليه بانيه': 'A practical seafood choice that serves quickly while still presenting neatly.',
  'سمك مقلي مع الصلصة': 'A balanced seafood dish that combines a clear presentation with an approachable flavor profile.',
  'كريم كراميل': 'A soft and elegant dessert that gives the sweets corner a calm, polished finish.',
  'كنافة بالقشطة': 'One of the most visually rich oriental desserts and a familiar favorite in classic hospitality menus.',
  'بسـبوسة بالقشطة': 'A richer basbousa variation that makes the dessert station feel fuller and more luxurious.',
  'بسبوسة باللوز': 'An oriental dessert that adds texture and a well-loved variety to the sweets buffet.',
  'تورتة فراولة': 'A refreshing fruit-forward cake that lightens the richer chocolate and oriental dessert options.',
  'تورتة شوكولاتة': 'A deep, indulgent cake that lifts the sense of luxury inside the dessert station.',
  'تشكيلة حلويات فرنسية متنوعة': 'Elegant bite-sized pastries that fill the table with refined variety and a polished finish.',
  'أم علي': 'A traditional warm dessert that gives the sweets corner a familiar and comforting opening note.',
  جلي: 'A lighter chilled item that adds color and freshness among richer desserts.',
  سواريه: 'Elegant bite-sized pieces that suit open dessert displays and a more refined presentation style.',
  'بلح الشام': 'A popular oriental sweet that brings familiarity and variety to the overall selection.',
  'كاسات كنافة': 'A neat individual-serve format that makes service easier and the dessert station more polished.',
  'كاسات بسبوسة': 'A practical individual dessert option for serving oriental sweets with cleaner presentation.',
  'هرم من فاكهة الموسم الطازجة': 'A light and refreshing finish that balances the sweetness and richness of the broader buffet.',
  'مشروبات غازية': 'A dependable beverage choice that supports open hospitality and suits a range of guest preferences.',
  مياه: 'An essential presence that keeps hospitality balanced and guests comfortable throughout the event.',
};

const itemMeta: Record<string, Partial<Omit<MenuItem, 'id' | 'name'>>> = {
  'حمص بالطحينة': {
    badge: text('ركن بارد', badgeEnglish['ركن بارد']),
    description: text('افتتاحية كلاسيكية بطابع شرقي ناعم تناسب بداية ركن الضيافة.', itemDescriptionEnglish['حمص بالطحينة']),
  },
  متبل: {
    badge: text('ركن بارد', badgeEnglish['ركن بارد']),
    description: text('ملمس كريمي متوازن يكمّل ركن المقبلات بطابع مريح.', itemDescriptionEnglish['متبل']),
  },
  'سلطة يونانية': {
    badge: text('سلطة مميزة', badgeEnglish['سلطة مميزة']),
    featured: true,
    image: crops.goldSalad,
    description: text('سلطة منعشة بألوان واضحة وحضور بصري أنيق على خط التقديم.', itemDescriptionEnglish['سلطة يونانية']),
    tags: [text('منعشة', tagEnglish['منعشة']), text('خفيفة', tagEnglish['خفيفة'])],
  },
  'سلطة روكا بالجبنة': {
    badge: text('اختيار شيف', badgeEnglish['اختيار شيف']),
    featured: true,
    description: text('مزيج أخضر أنيق يضيف توازناً بصرياً ونكهة محببة في ركن السلطات.', itemDescriptionEnglish['سلطة روكا بالجبنة']),
  },
  'سلطة الروكا': {
    badge: text('سلطة خضراء', badgeEnglish['سلطة خضراء']),
    description: text('خيار خفيف ينعش خط البوفيه ويكسر كثافة الأطباق الساخنة.', itemDescriptionEnglish['سلطة الروكا']),
  },
  'كبة مقلية': {
    badge: text('موالح راقية', badgeEnglish['موالح راقية']),
    featured: true,
    image: crops.goldSavory,
    description: text('قطعة استقبال عملية ومرغوبة تناسب البوفيه المفتوح والضيافة الجانبية.', itemDescriptionEnglish['كبة مقلية']),
    tags: [text('مقرمش', tagEnglish['مقرمش']), text('مناسب للاستقبال', tagEnglish['مناسب للاستقبال'])],
  },
  'ميني بيتزا': {
    badge: text('مخبوزات', badgeEnglish['مخبوزات']),
    featured: true,
    image: crops.goldPastries,
    description: text('أحد أكثر عناصر المعجنات جذباً بصرياً وسهولة في التقديم السريع.', itemDescriptionEnglish['ميني بيتزا']),
    tags: [text('محبوبة', tagEnglish['محبوبة']), text('مناسبة للتوزيع', tagEnglish['مناسبة للتوزيع'])],
  },
  'فطائر بالجبنة': {
    badge: text('مخبوزات', badgeEnglish['مخبوزات']),
    featured: true,
    image: crops.silverPastries,
    description: text('خيار ناعم ومحبوب يضيف دفئاً واضحاً إلى ركن المعجنات.', itemDescriptionEnglish['فطائر بالجبنة']),
  },
  'فطائر بالزعتر': {
    badge: text('مخبوزات', badgeEnglish['مخبوزات']),
    description: text('نكهة كلاسيكية تمنح الركن طابعاً شرقياً مألوفاً.', itemDescriptionEnglish['فطائر بالزعتر']),
  },
  'فطائر سبانخ': {
    badge: text('مخبوزات', badgeEnglish['مخبوزات']),
    description: text('توازن جميل بين الطابع النباتي والتقديم السريع.', itemDescriptionEnglish['فطائر سبانخ']),
  },
  'جمبري مقلي': {
    badge: text('طبق بارز', badgeEnglish['طبق بارز']),
    featured: true,
    image: crops.silverHot,
    description: text('طبق بحري لافت يرفع مستوى البوفيه فور ظهوره على الطاولة.', itemDescriptionEnglish['جمبري مقلي']),
    tags: [text('بحري', tagEnglish['بحري']), text('ساخن', tagEnglish['ساخن'])],
  },
  'مشويات مشكلة': {
    badge: text('الأكثر طلباً', badgeEnglish['الأكثر طلباً']),
    featured: true,
    image: crops.goldGrill,
    description: text('التوقيع الأقوى في ركن الأطباق الساخنة بحضور بصري غني وشهي.', itemDescriptionEnglish['مشويات مشكلة']),
    tags: [text('مشاوي', tagEnglish['مشاوي']), text('مناسب للمناسبات الكبيرة', tagEnglish['مناسب للمناسبات الكبيرة'])],
  },
  كباب: {
    badge: text('مشويات', badgeEnglish['مشويات']),
    description: text('خيار ثابت ومرغوب يعزز ركن المشويات بطابع عربي واضح.', itemDescriptionEnglish['كباب']),
  },
  أوصال: {
    badge: text('مشويات', badgeEnglish['مشويات']),
    description: text('قطعة لحم غنية تضيف عمقاً إلى خط الأطباق الساخنة.', itemDescriptionEnglish['أوصال']),
  },
  'شيش طاووق': {
    badge: text('مشويات', badgeEnglish['مشويات']),
    description: text('خيار خفيف ومحبوب يوازن بين اللحوم والخيارات البحرية.', itemDescriptionEnglish['شيش طاووق']),
  },
  'برياني دجاج': {
    badge: text('طبق رئيسي', badgeEnglish['طبق رئيسي']),
    featured: true,
    image: crops.goldBiryani,
    description: text('تقديم شرقي غني بالألوان والتوابل يلفت النظر فوراً في البوفيه.', itemDescriptionEnglish['برياني دجاج']),
    tags: [text('أرز', tagEnglish['أرز']), text('طبق غني', tagEnglish['طبق غني'])],
  },
  'ثمار البحر مع الأرز "باييلا"': {
    badge: text('طبق فاخر', badgeEnglish['طبق فاخر']),
    featured: true,
    description: text('خيار فاخر يرفع مستوى التقديم في المناسبات التي تبحث عن تنوع أوسع.', itemDescriptionEnglish['ثمار البحر مع الأرز "باييلا"']),
  },
  'سمك فيليه بانيه': {
    badge: text('بحري', badgeEnglish['بحري']),
    description: text('قطعة بحرية عملية تناسب التقديم السريع وتحافظ على حضور أنيق.', itemDescriptionEnglish['سمك فيليه بانيه']),
  },
  'سمك مقلي مع الصلصة': {
    badge: text('بحري', badgeEnglish['بحري']),
    description: text('خيار بحري متوازن يجمع بين النكهة والتقديم الواضح.', itemDescriptionEnglish['سمك مقلي مع الصلصة']),
  },
  'كريم كراميل': {
    badge: text('حلو كلاسيكي', badgeEnglish['حلو كلاسيكي']),
    featured: true,
    image: crops.silverDesserts,
    description: text('عنصر ناعم وفخم يضيف هدوءاً وأناقة إلى ركن الحلى.', itemDescriptionEnglish['كريم كراميل']),
    tags: [text('كلاسيكي', tagEnglish['كلاسيكي']), text('محبوب', tagEnglish['محبوب'])],
  },
  'كنافة بالقشطة': {
    badge: text('شرقي', badgeEnglish['شرقي']),
    featured: true,
    image: crops.dessertLevel2,
    description: text('من أكثر عناصر الحلى حضوراً في الذائقة الشرقية وبشكل بصري غني.', itemDescriptionEnglish['كنافة بالقشطة']),
    tags: [text('شرقي', tagEnglish['شرقي']), text('ذهبي', tagEnglish['ذهبي'])],
  },
  'بسـبوسة بالقشطة': {
    badge: text('شرقي', badgeEnglish['شرقي']),
    image: crops.dessertLevel2,
    description: text('نسخة أكثر ثراء من البسبوسة تعطي ركن الحلى طابعاً أكثر فخامة.', itemDescriptionEnglish['بسـبوسة بالقشطة']),
  },
  'بسبوسة باللوز': {
    badge: text('شرقي', badgeEnglish['شرقي']),
    image: crops.dessertLevel2,
    description: text('حلو شرقي يضيف ملمساً واضحاً وتنوعاً محبوباً إلى بوفيه الحلى.', itemDescriptionEnglish['بسبوسة باللوز']),
  },
  'تورتة فراولة': {
    badge: text('تورتة', badgeEnglish['تورتة']),
    featured: true,
    description: text('لمسة فاكهية منعشة تكسر ثقل الشوكولاتة والحلويات الشرقية.', itemDescriptionEnglish['تورتة فراولة']),
  },
  'تورتة شوكولاتة': {
    badge: text('تورتة', badgeEnglish['تورتة']),
    description: text('عنصر غني يرفع إحساس الفخامة داخل ركن التحلية.', itemDescriptionEnglish['تورتة شوكولاتة']),
  },
  'تشكيلة حلويات فرنسية متنوعة': {
    badge: text('فرنسي', badgeEnglish['فرنسي']),
    description: text('تفاصيل صغيرة أنيقة تملأ الطاولة بتنوع فاخر ومظهر احترافي.', itemDescriptionEnglish['تشكيلة حلويات فرنسية متنوعة']),
  },
  'أم علي': {
    badge: text('شرقي دافئ', badgeEnglish['شرقي دافئ']),
    featured: true,
    image: crops.silverDesserts,
    description: text('حلو شرقي تقليدي يمنح ركن الحلى بداية مألوفة ومحبوبة.', itemDescriptionEnglish['أم علي']),
  },
  'تورتات مشكلة': {
    badge: text('تورتة', badgeEnglish['تورتة']),
    image: crops.silverDesserts,
    description: text(
      'عرض متنوع من التورتات يمنح ركن الحلى شكلاً أغنى ويجعل الاختيار أسهل للضيوف.',
      'A varied cake selection that makes the dessert station feel richer and easier for guests to enjoy at a glance.'
    ),
  },
  جلي: {
    badge: text('بارد', badgeEnglish['بارد']),
    description: text('عنصر خفيف يضيف لوناً وانتعاشاً بين الحلويات الثقيلة.', itemDescriptionEnglish['جلي']),
  },
  سواريه: {
    badge: text('عرض فاخر', badgeEnglish['عرض فاخر']),
    image: crops.silverDesserts,
    description: text('قطع مرتبة وراقية تناسب الطاولات المفتوحة وعرض الحلى الراقي.', itemDescriptionEnglish['سواريه']),
  },
  'بلح الشام': {
    badge: text('شرقي', badgeEnglish['شرقي']),
    image: crops.dessertLevel1,
    description: text('قطعة شرقية شعبية تمنح التشكيلة قرباً وتنوعاً محبباً.', itemDescriptionEnglish['بلح الشام']),
  },
  'كاسات كنافة': {
    badge: text('تقديم فردي', badgeEnglish['تقديم فردي']),
    image: crops.dessertLevel2,
    description: text('شكل فردي مرتب يسهّل الخدمة ويجعل ركن الحلى أكثر أناقة.', itemDescriptionEnglish['كاسات كنافة']),
  },
  'كاسات بسبوسة': {
    badge: text('تقديم فردي', badgeEnglish['تقديم فردي']),
    image: crops.silverDesserts,
    description: text('حل عملي لعرض الحلى الشرقي بتنسيق سريع وأنيق.', itemDescriptionEnglish['كاسات بسبوسة']),
  },
  'هرم من فاكهة الموسم الطازجة': {
    badge: text('فواكه طازجة', badgeEnglish['فواكه طازجة']),
    description: text('ختام خفيف ومنعش يوازن بين الحلويات والأطباق الساخنة.', itemDescriptionEnglish['هرم من فاكهة الموسم الطازجة']),
  },
  'مشروبات غازية': {
    badge: text('مشروبات', badgeEnglish['مشروبات']),
    description: text('خيار ثابت يدعم الضيافة المفتوحة ويخدم مختلف الأذواق.', itemDescriptionEnglish['مشروبات غازية']),
  },
  مياه: {
    badge: text('أساسي', badgeEnglish['أساسي']),
    description: text('حضور ضروري يحافظ على توازن الضيافة وراحة الضيوف.', itemDescriptionEnglish['مياه']),
  },
};

const localizeItemName = (name: string) => text(name, itemNameEnglish[name] ?? name);

const localizeBadge = (badge?: string) =>
  badge ? text(badge, badgeEnglish[badge] ?? badge) : undefined;

const buildMenuItems = (scope: string, names: string[], fallbackBadge?: string): MenuItem[] =>
  names.map((name, index) => {
    const meta = itemMeta[name] ?? {};

    return {
      id: `${scope}-${index + 1}`,
      name: localizeItemName(name),
      description: meta.description,
      image: meta.image,
      badge: meta.badge ?? localizeBadge(fallbackBadge),
      featured: meta.featured ?? false,
      tags: meta.tags,
    };
  });

const silverDessertItems = buildMenuItems(
  'silver-desserts',
  [
    'تورتة كيوي',
    'تورتة فواكه',
    'تورتة فراولة',
    'تورتة شوكولاتة',
    'مهلبية',
    'موس شوكولاتة',
    'تورتة خوخ',
    'تورتة بلاك فورست',
    'كنافة بالقشطة',
    'بسبوسة باللوز',
    'تشكيلة حلويات فرنسية متنوعة',
    'كريم كراميل',
    'جلي',
    'كاسترد',
    'تورتة موكا',
    'تارت فراولة',
  ],
  'حلويات'
);

const goldDessertItems = buildMenuItems(
  'gold-desserts',
  [
    'تورتة كيوي',
    'تورتة فواكه',
    'تورتة فراولة',
    'تورتة شوكولاتة',
    'مهلبية',
    'موس شوكولاتة',
    'تورتة خوخ',
    'تورتة بلاك فورست',
    'كنافة بالقشطة',
    'بسبوسة باللوز',
    'تشكيلة حلويات فرنسية متنوعة',
    'كريم كراميل',
    'جلي',
    'كاسترد',
    'تورتة موكا',
    'تارت فراولة',
  ],
  'حلويات'
);

const dessertLevelOneItems = buildMenuItems(
  'dessert-level-1',
  ['أم علي', 'بسبوسة باللوز', 'كنافة بالقشطة', 'تورتات مشكلة', 'كريم كراميل', 'جلي', 'سواريه', 'بلح الشام'],
  'قائمة أولى'
);

const dessertLevelTwoItems = buildMenuItems(
  'dessert-level-2',
  [
    'أم علي',
    'بسـبوسة بالقشطة',
    'كنافة بالقشطة',
    'تورتات مشكلة',
    'كريم كراميل',
    'جلي',
    'سواريه',
    'بلح الشام',
    'كاسات كنافة',
    'كاسات بسبوسة',
  ],
  'قائمة ثانية'
);

const dessertLevelThreeItems = buildMenuItems(
  'dessert-level-3',
  [
    'أم علي',
    'بسـبوسة بالقشطة',
    'كنافة بالقشطة',
    'تورتات مشكلة',
    'كريم كراميل',
    'جلي',
    'سواريه',
    'بلح الشام',
    'كاسات كنافة',
    'كاسات بسبوسة',
    'بسبوسة باللوز',
  ],
  'قائمة ثالثة'
);

const translateItems = (names: string[]) => names.map(localizeItemName);

const buffetPackages: BuffetPackage[] = [
  {
    id: 'silver',
    name: text('الباقة الفضية', 'Silver Buffet'),
    label: text('تنسيق متوازن', 'Balanced Selection'),
    description: text(
      'باقة عملية مرتبة تجمع بين العرض الأنيق والتنوع الواضح، وتمنحك ركن ضيافة غني من دون ازدحام بصري. مناسبة للمناسبات التي تبحث عن فخامة هادئة وتنظيم واضح للأصناف.',
      'A polished buffet collection that balances elegant presentation with clear variety, creating a rich hospitality spread without visual clutter. It suits occasions looking for composed luxury and easy-to-read selection flow.'
    ),
    brochureImage: '/images/menu-items/buffet-silver.jpg',
    highlights: [
      text(
        'ركن متوازن يبدأ بمقبلات وسلطات واضحة وينتقل بسلاسة إلى المعجنات والأطباق الساخنة.',
        'A balanced setup that opens with clear appetizers and salads before moving smoothly into pastries and hot dishes.'
      ),
      text(
        'الحلويات هنا متنوعة بما يكفي لصناعة نهاية غنية ومبهجة من دون تشتيت.',
        'The dessert station adds enough variety to create a rich and joyful finish without feeling overcrowded.'
      ),
      text(
        'مناسبة للحفلات العائلية والمناسبات التي تحتاج عرضاً مرتباً وسهل القراءة.',
        'Ideal for family celebrations and events that benefit from an organized, easy-to-follow buffet display.'
      ),
    ],
    sections: [
      {
        id: 'cold-appetizers',
        title: text('المقبلات الباردة', 'Cold Appetizers'),
        summary: text(
          'ركن افتتاحي هادئ يجهز الذائقة قبل الدخول على السلطات والمعجنات، مع حضور شرقي مألوف ومرتب.',
          'A calm opening station that prepares the palate before salads and pastries, with a familiar and neatly presented oriental selection.'
        ),
        coverImage: crops.silverHospitality,
        items: buildMenuItems(
          'silver-cold',
          [
            'حمص بالطحينة',
            'متبل',
            'بابا غنوج',
            'ورق عنب',
            'فتوش ميدا',
            'مخللات مشكلة مع الزيتون الأسود',
            'محمرة',
            'زبادي بالخيار',
          ],
          'بارد'
        ),
      },
      {
        id: 'salads',
        title: text('السلطات', 'Salads'),
        summary: text(
          'تشكيلة سلطات بألوان خفيفة وطابع منعش تضيف التوازن وتكسر كثافة الأطباق الرئيسية.',
          'A refreshing salad selection with lighter colors and a clean feel that balances the weight of the main dishes.'
        ),
        coverImage: '/images/menu-items/buffet-silver.jpg',
        items: buildMenuItems(
          'silver-salads',
          [
            'سلطة الروكا',
            'تبولة',
            'سلطة روسية',
            'سلطة نيسواز',
            'سلطة الذرة مع الفطر',
            'سلطة بالدجاج والمايونيز',
            'سلطة أرمنية',
            'سلطة يونانية',
            'سلطة شيف',
            'سلطة الشمندر',
            'سلطة فرنسية',
            'سلطة بطاطس',
          ],
          'سلطة'
        ),
      },
      {
        id: 'pastries',
        title: text('المعجنات', 'Pastries'),
        summary: text(
          'ركن مخبوزات صغير لكنه مؤثر، يمنح الضيوف خيارات خفيفة وسريعة التناول بملمس دافئ.',
          'A smaller pastry station with strong appeal, offering warm, light, and easy-to-serve bites for guests.'
        ),
        coverImage: crops.silverPastries,
        items: buildMenuItems(
          'silver-pastries',
          ['كبة مقلية', 'سمبوسك باللحم', 'ميني بيتزا', 'فطائر بالجبنة', 'فطائر بالزعتر', 'فطائر سبانخ'],
          'معجنات'
        ),
      },
      {
        id: 'hot-meals',
        title: text('المأكولات الساخنة', 'Hot Dishes'),
        summary: text(
          'القلب الحقيقي للباقة الفضية، وفيه تنوع واضح بين البحري واللحوم والدجاج والأرز والمكرونات.',
          'The heart of the silver buffet, with clear variety across seafood, meat, chicken, rice, and pasta selections.'
        ),
        coverImage: crops.silverHot,
        items: buildMenuItems(
          'silver-hot',
          [
            'جمبري مقلي',
            'سمك فيليه بانيه',
            'مشويات مشكلة',
            'أوصال',
            'شيش طاووق',
            'لازانيا بولونيز',
            'مكرونة مشكلة',
            'أرز بالبازلاء والمكسرات',
            'صيادية سمك',
            'خضار مشكل مع الأوصال',
            'لحم مع صلصة الفلفل على الطريقة الصينية',
            'دجاج محمر بالفرن',
            'أرز شعيرية',
            'إسكالوب بانيه',
            'فيتوتشيني ألفريدو بالكريمة',
            'برياني دجاج',
            'شيش كباب',
            'مكرونة بشاميل',
            'دجاج إيطالي',
          ],
          'ساخن'
        ),
      },
      {
        id: 'desserts',
        title: text('الحلويات', 'Desserts'),
        summary: text(
          'ختام بصري غني يجمع بين التورتات والحلويات الشرقية والعناصر الباردة في ركن واحد متماسك.',
          'A rich dessert finale that brings cakes, oriental sweets, and chilled items together in one cohesive presentation.'
        ),
        coverImage: crops.silverDesserts,
        items: silverDessertItems,
      },
      {
        id: 'fruit',
        title: text('الفاكهة', 'Fresh Fruit'),
        summary: text(
          'ركن منعش ينهي المشهد برشاقة ويعطي الطاولة توازناً لونياً مريحاً.',
          'A refreshing closing station that lightens the buffet and adds a clean visual balance to the table.'
        ),
        coverImage: crops.silverDesserts,
        items: buildMenuItems('silver-fruit', ['هرم من فاكهة الموسم الطازجة'], 'فواكه'),
      },
      {
        id: 'drinks',
        title: text('المشروبات', 'Beverages'),
        summary: text(
          'أساسيات الخدمة التي تضمن استمرارية الضيافة من البداية حتى نهاية المناسبة.',
          'Service essentials that keep hospitality flowing smoothly from the start of the occasion to its close.'
        ),
        items: buildMenuItems('silver-drinks', ['مشروبات غازية', 'مياه'], 'مشروبات'),
      },
    ],
  },
  {
    id: 'gold',
    name: text('الباقة الذهبية', 'Gold Buffet'),
    label: text('تنوع أوسع', 'Expanded Variety'),
    description: text(
      'باقة أغنى بصرياً وتفصيلياً، موجهة للمناسبات التي تريد مستوى ضيافة أعلى وتنوعاً أوضح في السلطات والأطباق الساخنة والمعجنات. تمنح الطاولة حضوراً أقوى من أول نظرة.',
      'A richer and more layered buffet designed for events that want a higher hospitality tier and stronger variety across salads, pastries, and hot dishes. It gives the table a more impressive presence from the first glance.'
    ),
    brochureImage: '/images/menu-items/buffet-gold.jpg',
    highlights: [
      text(
        'اتساع أكبر في السلطات والركن البارد مع حضور بصري واضح ومتنوع.',
        'A broader cold and salad station with stronger visual variety and a more elevated first impression.'
      ),
      text(
        'المأكولات الساخنة هنا أكثر جرأة وتنوعاً مع مشاوي وأطباق بحرية وأرز غني.',
        'The hot dishes feel bolder and more diverse, combining grills, seafood, and fuller rice selections.'
      ),
      text(
        'اختيار مناسب للمناسبات التي تريد انطباعاً أفخم على مستوى العرض والتفاصيل.',
        'A strong fit for occasions that want a more luxurious impression in both presentation and detail.'
      ),
    ],
    sections: [
      {
        id: 'cold-appetizers',
        title: text('المقبلات الباردة', 'Cold Appetizers'),
        summary: text(
          'خط افتتاحي منظم يضع المقبلات الباردة والمذاقات الشرقية في مقدمة المشهد بشكل راق وواضح.',
          'An organized opening line that places cold appetizers and oriental flavors at the front of the buffet with clarity and refinement.'
        ),
        coverImage: '/images/menu-items/buffet-gold.jpg',
        items: buildMenuItems(
          'gold-cold',
          [
            'حمص يوناني',
            'متبل',
            'بابا غنوج',
            'فتوش',
            'تبولة',
            'مخللات مشكلة',
            'مخللات مشكلة مع الزيتون الأسود',
            'مسقعة باذنجان',
            'زبادي بالخيار',
          ],
          'بارد'
        ),
      },
      {
        id: 'salads',
        title: text('السلطات', 'Salads'),
        summary: text(
          'ركن سلطات أوسع من الفضي، يعطيك تنوعاً بصرياً أكبر ويملأ الطاولة بخيارات منعشة وفاخرة.',
          'A wider salad station than the silver buffet, offering more visual range and a fuller selection of refreshing premium options.'
        ),
        coverImage: crops.goldSalad,
        items: buildMenuItems(
          'gold-salads',
          [
            'ورق عنب',
            'سلطة روكا بالجبنة',
            'سلطة روسية',
            'سلطة الذرة مع المايونيز',
            'سلطة بالدجاج',
            'سلطة يونانية',
            'سلطة الشمندر',
            'سلطة الفصول الأربعة',
            'سلطة الفاصوليا الحمراء',
            'سلطة الجمبري',
            'سلطة خضروات الموسم',
            'مراية لحوم باردة',
          ],
          'سلطة'
        ),
      },
      {
        id: 'pastries',
        title: text('المعجنات', 'Pastries'),
        summary: text(
          'معجنات متنوعة وسريعة التقديم تعزز الإيقاع البصري للبوفيه وتناسب الضيافة المتحركة.',
          'A varied pastry selection that serves quickly, adds movement to the buffet, and suits circulating hospitality.'
        ),
        coverImage: crops.goldPastries,
        items: buildMenuItems(
          'gold-pastries',
          ['كبة مقلية', 'سمبوسك باللحم', 'ميني بيتزا', 'فطائر بالجبنة', 'فطائر بالزعتر', 'فطائر سبانخ'],
          'معجنات'
        ),
      },
      {
        id: 'hot-meals',
        title: text('المأكولات الساخنة', 'Hot Dishes'),
        summary: text(
          'أغنى أقسام الباقة الذهبية، وفيه تدرج فاخر بين المشويات والأطباق البحرية والأرزات الغنية.',
          'The richest section of the gold buffet, with a premium progression across grills, seafood dishes, and fuller rice selections.'
        ),
        coverImage: crops.goldGrill,
        items: buildMenuItems(
          'gold-hot',
          [
            'ثمار البحر مع الأرز "باييلا"',
            'جمبري مقلي',
            'سمك مقلي مع الصلصة',
            'مشويات مشكلة',
            'كباب',
            'أوصال',
            'شيش طاووق',
            'لازانيا بولونيز',
            'محاشي مشكلة',
            'صيادية سمك',
            'إسكالوب بانيه',
            'سمكة حارة',
            'أرز شعيرية',
            'أرز مكسيكي',
            'بامية بالأوصال',
            'برياني دجاج',
            'دجاج تندوري مشوي على الفحم',
          ],
          'ساخن'
        ),
      },
      {
        id: 'desserts',
        title: text('الحلويات', 'Desserts'),
        summary: text(
          'ركن حلى متكامل يعكس فخامة الباقة الذهبية ويمنح الضيوف نهاية غنية ومتنوعة.',
          'A complete dessert station that reflects the richness of the gold buffet and gives guests a more varied and indulgent finish.'
        ),
        coverImage: crops.dessertLevel2,
        items: goldDessertItems,
      },
      {
        id: 'fruit',
        title: text('الفاكهة', 'Fresh Fruit'),
        summary: text(
          'عنصر بصري خفيف يوازن كثافة المشويات والأطباق الغنية داخل البوفيه.',
          'A light visual element that balances the density of the grilled and richer buffet dishes.'
        ),
        coverImage: crops.goldSalad,
        items: buildMenuItems('gold-fruit', ['هرم من فاكهة الموسم الطازجة'], 'فواكه'),
      },
      {
        id: 'drinks',
        title: text('المشروبات', 'Beverages'),
        summary: text(
          'أساسيات الخدمة التي تضمن استمرارية الضيافة من البداية حتى نهاية المناسبة.',
          'Service essentials that maintain smooth hospitality from the opening welcome through the end of the event.'
        ),
        items: buildMenuItems('gold-drinks', ['مشروبات غازية', 'مياه'], 'مشروبات'),
      },
    ],
  },
];

const dessertBuffetLevels: DessertBuffetLevel[] = [
  {
    id: 'level-1',
    name: text('بوفيه حلى القائمة الأولى', 'Dessert Buffet Level One'),
    summary: text(
      'قائمة مختصرة وأنيقة تناسب ركن حلى مرتب بطابع شرقي كلاسيكي واضح ومحبوب.',
      'A concise and elegant sweets selection suited to a well-composed dessert station with a familiar classic oriental identity.'
    ),
    items: dessertLevelOneItems,
    note: text(
      'هذا المستوى مناسب إذا كنت تريد ركناً واضحاً ومبهجاً دون توسع كبير في الأصناف الفردية.',
      'This level suits events that want a clear and cheerful dessert corner without expanding heavily into individual servings.'
    ),
    brochureImage: '/images/menu-items/buffet-dessert-lists.jpg',
    coverImage: crops.dessertLevel1,
    spotlightIds: ['dessert-level-1-1', 'dessert-level-1-2', 'dessert-level-1-3'],
  },
  {
    id: 'level-2',
    name: text('بوفيه حلى القائمة الثانية', 'Dessert Buffet Level Two'),
    summary: text(
      'ترقية عملية تضيف أشكال التقديم الفردي وتمنح ركن الحلى حضوراً أكثر تنوعاً وتنظيماً.',
      'A practical upgrade that introduces individual serving styles and gives the dessert station more variety and structure.'
    ),
    items: dessertLevelTwoItems,
    note: text(
      'هذا المستوى يوازن بين الكلاسيكي والحديث من خلال إضافة الكاسات وخيارات الخدمة الفردية.',
      'This level balances classic and contemporary presentation by adding cups and more individual-serve formats.'
    ),
    brochureImage: '/images/menu-items/buffet-dessert-lists.jpg',
    coverImage: crops.dessertLevel2,
    spotlightIds: ['dessert-level-2-3', 'dessert-level-2-5', 'dessert-level-2-8'],
  },
  {
    id: 'level-3',
    name: text('بوفيه حلى القائمة الثالثة', 'Dessert Buffet Level Three'),
    summary: text(
      'المستوى الأكثر غنى في العرض، ويعطي ركن الحلى كثافة أجمل وتدرجاً أوضح أمام الضيوف.',
      'The fullest presentation level, giving the dessert station stronger density, more range, and a clearer visual progression for guests.'
    ),
    items: dessertLevelThreeItems,
    note: text(
      'أنسب اختيار إذا كنت تريد ركن حلى مكتمل التنوّع يجمع بين الشرقي والتقديم الفردي واللمسات الفاخرة.',
      'The best choice when you want a more complete dessert spread that combines oriental sweets, individual presentation, and richer finishing touches.'
    ),
    brochureImage: '/images/menu-items/buffet-dessert-lists.jpg',
    coverImage: crops.silverDesserts,
    spotlightIds: ['dessert-level-3-3', 'dessert-level-3-5', 'dessert-level-3-8', 'dessert-level-3-11'],
  },
];

const millerTrays: MillerTray[] = [
  {
    id: 'stuffed-dates',
    name: text('تمر محشي', itemNameEnglish['تمر محشي']),
    price: '205',
    count: text('75 حبة', '75 pieces'),
    image: crops.trays.stuffedDates,
    category: 'sweet',
    note: text(
      'صحن استقبال أنيق بطابع تقليدي فاخر يناسب بداية الضيافة والطاولات الجانبية.',
      'An elegant reception tray with a classic premium feel, ideal for the first moments of hospitality and side tables.'
    ),
  },
  {
    id: 'name-chocolate',
    name: text('شوكلاد بالأسماء', itemNameEnglish['شوكلاد بالأسماء']),
    price: '368',
    count: text('48 حبة', '48 pieces'),
    image: crops.trays.nameChocolate,
    category: 'sweet',
    note: text(
      'قطعة مخصصة تضيف لمسة شخصية راقية وتناسب المناسبات التي تهتم بالتفاصيل الخاصة.',
      'A personalized option that adds a refined custom touch and suits occasions that value detail-led presentation.'
    ),
  },
  {
    id: 'cheesecake-cups',
    name: text('كاسات تشيز', itemNameEnglish['كاسات تشيز']),
    price: '375',
    count: text('35 حبة', '35 pieces'),
    image: crops.trays.cheesecakeCups,
    category: 'sweet',
    note: text(
      'تقديم فردي سريع يضيف ألواناً واضحة وتنوعاً أنيقاً إلى ركن الحلى.',
      'A quick individual-serve format that adds visible color and refined variety to the sweets station.'
    ),
  },
  {
    id: 'open-chocolate',
    name: text('شوكلاد مكشوف', itemNameEnglish['شوكلاد مكشوف']),
    price: '415',
    count: text('155 حبة', '155 pieces'),
    image: crops.trays.openChocolate,
    category: 'sweet',
    note: text(
      'كمية كبيرة بملمس فاخر وتنوع لافت تناسب المناسبات ذات عدد الضيوف الأكبر.',
      'A generous quantity with premium texture and noticeable variety, ideal for larger guest counts.'
    ),
  },
  {
    id: 'wrapped-chocolate',
    name: text('شوكلاد مغلف', itemNameEnglish['شوكلاد مغلف']),
    price: '415',
    count: text('125 حبة', '125 pieces'),
    image: crops.trays.wrappedChocolate,
    category: 'sweet',
    note: text(
      'خيار منظم وعملي للتقديم الفردي المستمر خلال المناسبة.',
      'A practical and orderly option for continuous individual service throughout the event.'
    ),
  },
  {
    id: 'cupcake',
    name: text('كب كيك', itemNameEnglish['كب كيك']),
    price: '272',
    count: text('48 حبة', '48 pieces'),
    image: crops.trays.cupcake,
    category: 'sweet',
    note: text(
      'صحن احتفالي بألوان محببة يمنح طاولة الضيافة روحاً أخف وأكثر بهجة.',
      'A cheerful tray with inviting color that gives the hospitality table a lighter and more festive tone.'
    ),
  },
  {
    id: 'mini-cheesecake',
    name: text('ميني تشيز كيك', itemNameEnglish['ميني تشيز كيك']),
    price: '272',
    count: text('48 حبة', '48 pieces'),
    image: crops.trays.miniCheesecake,
    category: 'sweet',
    note: text(
      'قطعة فردية متوازنة تضيف تنوعاً ناعماً وسهولة في الخدمة.',
      'A balanced single-serve piece that adds soft variety and easy service flow.'
    ),
  },
  {
    id: 'mixed-tart',
    name: text('تارت مشكل', itemNameEnglish['تارت مشكل']),
    price: '272',
    count: text('48 حبة', '48 pieces'),
    image: crops.trays.mixedTart,
    category: 'sweet',
    note: text(
      'ألوان وحشوات متعددة تجعل العرض أكثر فخامة وغنى بصرياً.',
      'Multiple colors and fillings make the display feel richer, fuller, and more luxurious.'
    ),
  },
  {
    id: 'french-truffle',
    name: text('ترافل فرنسي', itemNameEnglish['ترافل فرنسي']),
    price: '272',
    count: text('48 حبة', '48 pieces'),
    image: crops.trays.frenchTruffle,
    category: 'sweet',
    note: text(
      'صحن راق بملمس فاخر مناسب للطاولات التي تركز على التفاصيل الدقيقة.',
      'A refined tray with a premium finish, ideal for tables that emphasize detail and polish.'
    ),
  },
  {
    id: 'grape-leaves-kibbeh',
    name: text('ورق عنب وكبة', itemNameEnglish['ورق عنب وكبة']),
    price: '380',
    count: text('140 حبة', '140 pieces'),
    image: crops.trays.grapeLeavesKibbeh,
    category: 'savory',
    note: text(
      'صحن موالح كبير وعملي يغطي مساحة ضيافة واضحة ويخدم الاستقبال الممتد.',
      'A large and practical savory tray that covers a meaningful reception area and suits longer hospitality windows.'
    ),
  },
  {
    id: 'puff-pastry-tart',
    name: text('تارت بف باستري', itemNameEnglish['تارت بف باستري']),
    price: '360',
    count: text('56 حبة', '56 pieces'),
    image: crops.trays.puffPastryTart,
    category: 'savory',
    note: text(
      'قطع صغيرة أنيقة بطابع حديث تلائم الكوكتيل والضيافة المتحركة.',
      'Elegant bite-sized pieces with a modern touch, well suited to cocktail-style and circulating hospitality.'
    ),
  },
  {
    id: 'canape-tray',
    name: text('صحن كنابية', itemNameEnglish['صحن كنابية']),
    price: '360',
    count: text('48 حبة', '48 pieces'),
    image: crops.trays.canapeTray,
    category: 'savory',
    note: text(
      'خيار فاخر وسريع الخدمة يضيف رقيّاً واضحاً إلى ركن الموالح.',
      'A polished and fast-serving option that adds visible refinement to the savory station.'
    ),
  },
  {
    id: 'mini-tortilla',
    name: text('ميني تورتيلا', itemNameEnglish['ميني تورتيلا']),
    price: '395',
    count: text('90 حبة', '90 pieces'),
    image: crops.trays.miniTortilla,
    category: 'savory',
    note: text(
      'تقديم عصري منظم يعطي خط الموالح شكلاً حيوياً وحديثاً.',
      'A neat contemporary presentation that makes the savory line feel more lively and current.'
    ),
  },
  {
    id: 'mini-shawarma',
    name: text('ميني شاورما', itemNameEnglish['ميني شاورما']),
    price: '395',
    count: text('80 حبة', '80 pieces'),
    image: crops.trays.miniShawarma,
    category: 'savory',
    note: text(
      'ركن محبوب جداً في المناسبات الكبيرة ويضيف طابعاً معاصراً وسريع الالتقاط.',
      'A highly popular tray for larger occasions, adding a modern and easy-to-serve savory favorite.'
    ),
  },
];

const millerBundles: MillerBundle[] = [
  {
    id: '120',
    title: text('باقة 6 صحون', '6-Tray Bundle'),
    people: text('120 شخص', '120 guests'),
    trayCount: text('6 صحون', '6 trays'),
    price: '2094',
    image: '/images/menu-items/package-120.jpg',
    items: translateItems(['ترافل فرنسي', 'تارت مشكل', 'صحن كنابية', 'شوكلاد مغلف', 'ميني شاورما', 'ورق عنب وكبة']),
    note: text(
      'تركيبة متوازنة تغطي الحلو والمالح لعدد ضيوف متوسط مع شكل عرض مرتب وسهل الاختيار.',
      'A balanced combination that covers both sweet and savory service for a mid-sized guest count with a tidy, easy-to-choose presentation.'
    ),
  },
  {
    id: '160',
    title: text('باقة 8 صحون', '8-Tray Bundle'),
    people: text('160 شخص', '160 guests'),
    trayCount: text('8 صحون', '8 trays'),
    price: '2830',
    image: '/images/menu-items/package-160.jpg',
    items: translateItems([
      'شوكلاد مغلف',
      'ترافل فرنسي',
      'تارت مشكل',
      'ورق عنب وكبة',
      'صحن كنابية',
      'كاسات تشيز',
      'تارت بف باستري',
      'ميني شاورما',
    ]),
    note: text(
      'اختيار أوسع للمناسبات التي تحتاج تغطية أكبر وتنوعاً بصرياً أوضح في ركن الضيافة.',
      'A wider prepared selection for occasions that need broader coverage and stronger visual variety at the hospitality station.'
    ),
  },
  {
    id: '200',
    title: text('باقة 10 صحون', '10-Tray Bundle'),
    people: text('200 شخص', '200 guests'),
    trayCount: text('10 صحون', '10 trays'),
    price: '3496',
    image: '/images/menu-items/package-200.jpg',
    items: translateItems([
      'شوكلاد مغلف',
      'ترافل فرنسي',
      'تارت مشكل',
      'صحن كنابية',
      'كاسات تشيز',
      'تارت بف باستري',
      'ميني شاورما',
      'ورق عنب وكبة',
      'ميني تورتيلا',
      'ميني تشيز كيك',
    ]),
    note: text(
      'أفضل اختيار عندما تريد ركناً جاهزاً كبيراً وواضح التنوع لعدد ضيوف مرتفع.',
      'The strongest choice when you want a larger ready-made spread with clear variety for a higher guest count.'
    ),
  },
];

const menuPreviewPages: MenuPreviewPage[] = [
  {
    id: 'silver-preview',
    title: text('صورة الباقة الفضية الأصلية', 'Original Silver Buffet Page'),
    caption: text(
      'مرجع بصري للصفحة الأصلية مع الحفاظ على عرض حديث أكثر وضوحاً داخل الموقع.',
      'A visual reference to the original brochure page while keeping the site experience cleaner and easier to browse.'
    ),
    image: '/images/menu-items/buffet-silver.jpg',
  },
  {
    id: 'gold-preview',
    title: text('صورة الباقة الذهبية الأصلية', 'Original Gold Buffet Page'),
    caption: text(
      'مرجع الصفحة الأصلية للباقة الذهبية بكل أقسامها كما تظهر في البرشور.',
      'A reference to the original gold buffet page with its sections presented as they appear in the brochure.'
    ),
    image: '/images/menu-items/buffet-gold.jpg',
  },
  {
    id: 'dessert-preview',
    title: text('قوائم بوفيه الحلى الأصلية', 'Original Dessert Buffet Lists'),
    caption: text(
      'المرجع الأصلي للمستويات الثلاثة مع العناصر المضافة في كل مستوى.',
      'The original reference for all three dessert levels, including the extra elements added at each tier.'
    ),
    image: '/images/menu-items/buffet-dessert-lists.jpg',
  },
  {
    id: 'bundle-120-preview',
    title: text('باقة جاهزة لـ 120 شخص', 'Prepared Bundle for 120 Guests'),
    caption: text(
      'التجميع الأصلي المقترح لعدد 120 ضيفاً داخل برشور Miller Sweets.',
      'The original recommended tray combination for 120 guests from the Miller Sweets brochure.'
    ),
    image: '/images/menu-items/package-120.jpg',
  },
  {
    id: 'bundle-160-preview',
    title: text('باقة جاهزة لـ 160 شخص', 'Prepared Bundle for 160 Guests'),
    caption: text(
      'تركيبة أوسع للضيافة الجاهزة مع عدد صحون أكبر وتنوع أوضح.',
      'A broader ready-made hospitality arrangement with more trays and clearer variety.'
    ),
    image: '/images/menu-items/package-160.jpg',
  },
  {
    id: 'bundle-200-preview',
    title: text('باقة جاهزة لـ 200 شخص', 'Prepared Bundle for 200 Guests'),
    caption: text(
      'أكبر الباقات الجاهزة المتاحة حالياً داخل البرشور الأصلي.',
      'The largest ready-made tray bundle currently shown in the original brochure.'
    ),
    image: '/images/menu-items/package-200.jpg',
  },
];

const resolveMenuItem = (item: MenuItem, language?: string): ResolvedMenuItem => ({
  id: item.id,
  name: resolveText(item.name, language),
  description: item.description ? resolveText(item.description, language) : undefined,
  image: item.image,
  badge: item.badge ? resolveText(item.badge, language) : undefined,
  featured: item.featured,
  tags: item.tags?.map((tag) => resolveText(tag, language)),
});

const resolveMenuSection = (section: MenuSection, language?: string): ResolvedMenuSection => ({
  id: section.id,
  title: resolveText(section.title, language),
  summary: resolveText(section.summary, language),
  coverImage: section.coverImage,
  items: section.items.map((item) => resolveMenuItem(item, language)),
});

const resolveBuffetPackage = (pkg: BuffetPackage, language?: string): ResolvedBuffetPackage => ({
  id: pkg.id,
  name: resolveText(pkg.name, language),
  label: resolveText(pkg.label, language),
  description: resolveText(pkg.description, language),
  brochureImage: pkg.brochureImage,
  highlights: pkg.highlights.map((highlight) => resolveText(highlight, language)),
  sections: pkg.sections.map((section) => resolveMenuSection(section, language)),
});

const resolveDessertLevel = (
  level: DessertBuffetLevel,
  language?: string
): ResolvedDessertBuffetLevel => ({
  id: level.id,
  name: resolveText(level.name, language),
  summary: resolveText(level.summary, language),
  items: level.items.map((item) => resolveMenuItem(item, language)),
  note: resolveText(level.note, language),
  brochureImage: level.brochureImage,
  coverImage: level.coverImage,
  spotlightIds: level.spotlightIds,
});

const resolveMillerTray = (tray: MillerTray, language?: string): ResolvedMillerTray => ({
  id: tray.id,
  name: resolveText(tray.name, language),
  price: tray.price,
  count: resolveText(tray.count, language),
  image: tray.image,
  category: tray.category,
  note: resolveText(tray.note, language),
});

const resolveMillerBundle = (bundle: MillerBundle, language?: string): ResolvedMillerBundle => ({
  id: bundle.id,
  title: resolveText(bundle.title, language),
  people: resolveText(bundle.people, language),
  trayCount: resolveText(bundle.trayCount, language),
  price: bundle.price,
  image: bundle.image,
  items: bundle.items.map((item) => resolveText(item, language)),
  note: resolveText(bundle.note, language),
});

const resolvePreviewPage = (page: MenuPreviewPage, language?: string): ResolvedMenuPreviewPage => ({
  id: page.id,
  title: resolveText(page.title, language),
  caption: resolveText(page.caption, language),
  image: page.image,
});

export const getLocalizedMenuCatalog = (language?: string) => ({
  buffetPackages: buffetPackages.map((pkg) => resolveBuffetPackage(pkg, language)),
  dessertBuffetLevels: dessertBuffetLevels.map((level) => resolveDessertLevel(level, language)),
  millerTrays: millerTrays.map((tray) => resolveMillerTray(tray, language)),
  millerBundles: millerBundles.map((bundle) => resolveMillerBundle(bundle, language)),
  menuPreviewPages: menuPreviewPages.map((page) => resolvePreviewPage(page, language)),
});
