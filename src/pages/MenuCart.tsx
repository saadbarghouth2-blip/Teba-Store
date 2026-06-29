import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { isEnglishLanguage, pickLocalized } from '../lib/locale';
import {
  MENU_WHATSAPP_NUMBER,
  buildMenuOrderMessage,
  countMenuCartItems,
} from '../lib/menuWhatsApp';
import { isEmailJsConfigured, sendEmailJsTemplate } from '../lib/emailjs';
import {
  createEmptyCart,
  usePersistentMenuCart,
} from '../lib/menuCartState';

const MenuCart = () => {
  const { i18n } = useTranslation();
  const isEnglish = isEnglishLanguage(i18n.language);
  const { cart, setCart, customerInfo, setCustomerInfo } = usePersistentMenuCart();

  const itemCount = countMenuCartItems(cart);
  const trayCount = cart.trays.reduce((total, item) => total + item.quantity, 0);
  const bundleCount = cart.bundles.reduce((total, item) => total + item.quantity, 0);

  const copy = pickLocalized(i18n.language, {
    ar: {
      badge: 'صفحة السلة الكاملة',
      title: 'راجع طلبك كاملًا قبل الإرسال',
      description:
        'كل تفاصيل السلة في صفحة مستقلة حتى يراجع العميل الطلب براحة، ويعدل الكميات، ثم يرسل مباشرة عبر واتساب أو الإيميل.',
      backToMenu: 'الرجوع للمنيو',
      emptyTitle: 'السلة فارغة',
      emptyDescription: 'ابدأ من صفحة المنيو، واختر البوفيه أو الحلى أو الصواني والتجميعات، ثم ستظهر هنا بكل التفاصيل.',
      totalSelected: 'إجمالي الاختيارات',
      buffet: 'البوفيه',
      dessert: 'الحلى',
      trays: 'الصواني',
      bundles: 'التجميعات',
      buffetSection: 'البوفيه الرئيسي',
      dessertSection: 'بوفيه الحلى',
      traysSection: 'صواني Miller',
      bundlesSection: 'التجميعات الجاهزة',
      quantity: 'الكمية',
      remove: 'حذف',
      clear: 'تفريغ السلة',
      customerInfo: 'بيانات العميل',
      customerName: 'الاسم',
      customerPhone: 'رقم الجوال',
      customerEmail: 'البريد الإلكتروني',
      customerNotes: 'ملاحظات',
      customerNamePlaceholder: 'اكتب اسم العميل',
      customerPhonePlaceholder: '05xxxxxxxx',
      customerEmailPlaceholder: 'example@email.com',
      customerNotesPlaceholder: 'أي ملاحظات إضافية تخص الطلب أو المناسبة',
      sendWhatsApp: 'إرسال على واتساب',
      sendEmail: 'إرسال بالإيميل',
      missingCart: 'أضف عناصر إلى السلة أولًا قبل الإرسال.',
      missingCustomer: 'يرجى إدخال اسم العميل ورقم الجوال قبل إرسال الطلب.',
      missingEmail: 'يرجى إدخال البريد الإلكتروني قبل إرسال الطلب بالإيميل.',
      emailSuccess: 'تم إرسال الطلب بالإيميل بنجاح.',
      emailConfigError: 'أضف VITE_EMAILJS_PUBLIC_KEY أولًا لتفعيل الإرسال بالإيميل.',
      quickInfo: 'يمكنك هنا مراجعة كل العناصر وتعديلها قبل الإرسال النهائي.',
      priceLabel: 'السعر',
      countLabel: 'العدد',
      customQuote: 'حسب الطلب',
      readyToSend: 'الطلب جاهز للإرسال',
    },
    en: {
      badge: 'Full cart page',
      title: 'Review the complete order before sending',
      description:
        'A dedicated page for the full cart so customers can review everything, adjust quantities, and send directly by WhatsApp or email.',
      backToMenu: 'Back to menu',
      emptyTitle: 'Your cart is empty',
      emptyDescription: 'Start from the menu page, choose buffet, dessert, trays, or bundles, and they will appear here in full detail.',
      totalSelected: 'Total selections',
      buffet: 'Buffet',
      dessert: 'Dessert',
      trays: 'Trays',
      bundles: 'Bundles',
      buffetSection: 'Main buffet',
      dessertSection: 'Dessert buffet',
      traysSection: 'Miller trays',
      bundlesSection: 'Ready bundles',
      quantity: 'Quantity',
      remove: 'Remove',
      clear: 'Clear cart',
      customerInfo: 'Customer details',
      customerName: 'Name',
      customerPhone: 'Phone',
      customerEmail: 'Email',
      customerNotes: 'Notes',
      customerNamePlaceholder: 'Enter customer name',
      customerPhonePlaceholder: '05xxxxxxxx',
      customerEmailPlaceholder: 'example@email.com',
      customerNotesPlaceholder: 'Any extra details about the order or event',
      sendWhatsApp: 'Send via WhatsApp',
      sendEmail: 'Send by email',
      missingCart: 'Add items to the cart before sending.',
      missingCustomer: 'Please enter the customer name and phone number before sending.',
      missingEmail: 'Please enter the email address before sending by email.',
      emailSuccess: 'The order has been sent by email successfully.',
      emailConfigError: 'Add VITE_EMAILJS_PUBLIC_KEY first to enable email sending.',
      quickInfo: 'You can review and edit every part of the order here before final sending.',
      priceLabel: 'Price',
      countLabel: 'Count',
      customQuote: 'Custom quote',
      readyToSend: 'Ready to send',
    },
  });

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
      if (type === 'buffet-package') return { ...current, buffetPackage: undefined };
      if (type === 'dessert-level') return { ...current, dessertLevel: undefined };
      if (type === 'tray') return { ...current, trays: current.trays.filter((item) => item.id !== id) };
      return { ...current, bundles: current.bundles.filter((item) => item.id !== id) };
    });
  };

  const clearCart = () => setCart(createEmptyCart());

  const handleCustomerInfoChange = (field: keyof typeof customerInfo, value: string) => {
    setCustomerInfo((current) => ({ ...current, [field]: value }));
  };

  const handleSendToWhatsApp = () => {
    if (itemCount === 0) {
      toast.error(copy.missingCart);
      return;
    }

    if (!customerInfo.name.trim() || !customerInfo.phone.trim()) {
      toast.error(copy.missingCustomer);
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
  };

  const handleSendByEmail = async () => {
    if (itemCount === 0) {
      toast.error(copy.missingCart);
      return;
    }

    if (!customerInfo.name.trim() || !customerInfo.phone.trim()) {
      toast.error(copy.missingCustomer);
      return;
    }

    if (!customerInfo.email.trim()) {
      toast.error(copy.missingEmail);
      return;
    }

    if (!isEmailJsConfigured()) {
      toast.error(copy.emailConfigError);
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
        source_page: '/menu/cart',
        notes: customerInfo.notes.trim(),
      });

      toast.success(copy.emailSuccess);
    } catch {
      toast.error(isEnglish ? 'Failed to send the order by email.' : 'تعذر إرسال الطلب بالإيميل حاليًا.');
    }
  };

  return (
    <div className="menu-topography min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="menu-shell-width menu-shell-width--compact">
        <div className="rounded-[34px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/18 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
                <ShoppingBag size={16} />
                <span>{copy.badge}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{copy.title}</h1>
              <p className="mt-3 text-sm leading-7 text-white/66 sm:text-base">{copy.description}</p>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-yellow-400/30 hover:bg-white/10"
            >
              <ArrowUpRight size={16} />
              <span>{copy.backToMenu}</span>
            </Link>
          </div>

          {itemCount === 0 ? (
            <div className="mt-8 rounded-[30px] border border-dashed border-white/15 bg-black/20 px-6 py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-yellow-400/20 bg-yellow-400/10 text-yellow-300">
                <ShoppingBag size={26} />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-white">{copy.emptyTitle}</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/60">{copy.emptyDescription}</p>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="rounded-[30px] border border-yellow-400/18 bg-yellow-400/10 p-5 sm:p-6">
                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                  <div>
                    <p className="text-sm font-semibold text-yellow-200">{copy.readyToSend}</p>
                    <p className="mt-2 text-sm leading-7 text-white/72">{copy.quickInfo}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: copy.buffet, value: cart.buffetPackage ? 1 : 0 },
                      { label: copy.dessert, value: cart.dessertLevel ? 1 : 0 },
                      { label: copy.trays, value: trayCount },
                      { label: copy.bundles, value: bundleCount },
                    ].map((item) => (
                      <div key={item.label} className="rounded-[22px] border border-white/10 bg-black/20 px-4 py-4 text-center">
                        <div className="text-3xl font-bold text-white">{item.value}</div>
                        <div className="mt-1 text-sm text-white/55">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 inline-flex rounded-full border border-yellow-400/20 bg-black/20 px-4 py-2 text-sm font-semibold text-yellow-100">
                  {copy.totalSelected}: {itemCount}
                </div>
              </div>

              {cart.buffetPackage && (
                <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-yellow-300">{copy.buffetSection}</p>
                      <h3 className="mt-1 text-xl font-semibold text-white">{cart.buffetPackage.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem('buffet-package')}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:border-red-400/40 hover:text-red-200"
                    >
                      <Trash2 size={14} />
                      <span>{copy.remove}</span>
                    </button>
                  </div>
                  {cart.buffetPackage.description && (
                    <p className="mt-3 text-sm leading-7 text-white/65">{cart.buffetPackage.description}</p>
                  )}
                  <div className="mt-4 inline-flex rounded-full border border-yellow-400/15 bg-yellow-400/10 px-3 py-1.5 text-sm text-yellow-100">
                    {copy.priceLabel}: {copy.customQuote}
                  </div>
                </div>
              )}

              {cart.dessertLevel && (
                <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-yellow-300">{copy.dessertSection}</p>
                      <h3 className="mt-1 text-xl font-semibold text-white">{cart.dessertLevel.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem('dessert-level')}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:border-red-400/40 hover:text-red-200"
                    >
                      <Trash2 size={14} />
                      <span>{copy.remove}</span>
                    </button>
                  </div>
                  {cart.dessertLevel.summary && (
                    <p className="mt-3 text-sm leading-7 text-white/65">{cart.dessertLevel.summary}</p>
                  )}
                  <div className="mt-4 inline-flex rounded-full border border-yellow-400/15 bg-yellow-400/10 px-3 py-1.5 text-sm text-yellow-100">
                    {copy.priceLabel}: {copy.customQuote}
                  </div>
                </div>
              )}

              {cart.trays.length > 0 && (
                <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-yellow-300">{copy.traysSection}</p>
                  <div className="mt-4 space-y-3">
                    {cart.trays.map((item) => (
                      <div key={item.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                            <p className="mt-1 text-sm text-white/55">
                              {copy.priceLabel}: {item.price ? `${item.price} ${isEnglish ? 'SAR' : 'ر.س'}` : copy.customQuote}
                            </p>
                            {item.countLabel && (
                              <p className="mt-1 text-sm text-white/50">{copy.countLabel}: {item.countLabel}</p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCartItem('tray', item.id)}
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:border-red-400/40 hover:text-red-200"
                          >
                            <Trash2 size={14} />
                            <span>{copy.remove}</span>
                          </button>
                        </div>
                        <div className="mt-4 rounded-[18px] border border-white/10 bg-white/5 px-3 py-3">
                          <div className="mb-3 text-center text-sm text-white/60">{copy.quantity}</div>
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity('tray', item.id, item.quantity - 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
                            >
                              <Minus size={16} />
                            </button>
                            <div className="min-w-10 text-center text-lg font-semibold text-white">{item.quantity}</div>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity('tray', item.id, item.quantity + 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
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
                <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-yellow-300">{copy.bundlesSection}</p>
                  <div className="mt-4 space-y-3">
                    {cart.bundles.map((item) => (
                      <div key={item.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                            <p className="mt-1 text-sm text-white/55">
                              {copy.priceLabel}: {item.price ? `${item.price} ${isEnglish ? 'SAR' : 'ر.س'}` : copy.customQuote}
                            </p>
                            {item.people && <p className="mt-1 text-sm text-white/50">{item.people}</p>}
                            {item.trayCount && <p className="mt-1 text-sm text-white/50">{item.trayCount}</p>}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCartItem('bundle', item.id)}
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:border-red-400/40 hover:text-red-200"
                          >
                            <Trash2 size={14} />
                            <span>{copy.remove}</span>
                          </button>
                        </div>
                        <div className="mt-4 rounded-[18px] border border-white/10 bg-white/5 px-3 py-3">
                          <div className="mb-3 text-center text-sm text-white/60">{copy.quantity}</div>
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity('bundle', item.id, item.quantity - 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
                            >
                              <Minus size={16} />
                            </button>
                            <div className="min-w-10 text-center text-lg font-semibold text-white">{item.quantity}</div>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity('bundle', item.id, item.quantity + 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition hover:border-yellow-400/30 hover:text-yellow-200"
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

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-semibold text-white">{copy.customerInfo}</h2>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-white/70">{copy.customerName}</label>
                  <input
                    type="text"
                    value={customerInfo.name}
                    onChange={(event) => handleCustomerInfoChange('name', event.target.value)}
                    placeholder={copy.customerNamePlaceholder}
                    className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-white/70">{copy.customerPhone}</label>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(event) => handleCustomerInfoChange('phone', event.target.value)}
                    placeholder={copy.customerPhonePlaceholder}
                    className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-white/70">{copy.customerEmail}</label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(event) => handleCustomerInfoChange('email', event.target.value)}
                    placeholder={copy.customerEmailPlaceholder}
                    className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-white/70">{copy.customerNotes}</label>
                  <textarea
                    rows={5}
                    value={customerInfo.notes}
                    onChange={(event) => handleCustomerInfoChange('notes', event.target.value)}
                    placeholder={copy.customerNotesPlaceholder}
                    className="w-full resize-none rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-yellow-400/45"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
              <div className="rounded-[22px] border border-yellow-400/18 bg-yellow-400/10 px-4 py-4">
                <p className="text-sm font-semibold text-yellow-300">{copy.readyToSend}</p>
                <p className="mt-2 text-sm leading-7 text-white/62">{copy.quickInfo}</p>
              </div>

              <div className="mt-5 grid gap-3">
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition hover:border-white/20 hover:text-white"
                >
                  <Trash2 size={16} />
                  <span>{copy.clear}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendToWhatsApp}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-5 py-3 text-sm font-semibold text-yellow-100 transition hover:border-yellow-400/45 hover:bg-yellow-400/15"
                >
                  <MessageCircle size={16} />
                  <span>{copy.sendWhatsApp}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void handleSendByEmail();
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-5 py-3 text-sm font-semibold text-[#111111] transition hover:from-yellow-400 hover:to-yellow-500"
                >
                  <Mail size={16} />
                  <span>{copy.sendEmail}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCart;
