import { useEffect, useState } from 'react';
import type { MenuCartState, OrderCustomerInfo } from './menuWhatsApp';

const MENU_CART_STORAGE_KEY = 'qasr-tayiba-menu-cart';
const MENU_CUSTOMER_STORAGE_KEY = 'qasr-tayiba-menu-customer';

export const createEmptyCart = (): MenuCartState => ({
  trays: [],
  bundles: [],
});

export const createEmptyCustomerInfo = (): OrderCustomerInfo => ({
  name: '',
  phone: '',
  email: '',
  notes: '',
});

const readStorageValue = <T>(key: string, fallback: T) => {
  if (typeof window === 'undefined') return fallback;

  try {
    const rawValue = window.localStorage.getItem(key);
    if (!rawValue) return fallback;
    return { ...fallback, ...JSON.parse(rawValue) } as T;
  } catch {
    return fallback;
  }
};

export const usePersistentMenuCart = () => {
  const [cart, setCart] = useState<MenuCartState>(() =>
    readStorageValue<MenuCartState>(MENU_CART_STORAGE_KEY, createEmptyCart())
  );
  const [customerInfo, setCustomerInfo] = useState<OrderCustomerInfo>(() =>
    readStorageValue<OrderCustomerInfo>(MENU_CUSTOMER_STORAGE_KEY, createEmptyCustomerInfo())
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(MENU_CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(MENU_CUSTOMER_STORAGE_KEY, JSON.stringify(customerInfo));
  }, [customerInfo]);

  return {
    cart,
    setCart,
    customerInfo,
    setCustomerInfo,
  };
};
