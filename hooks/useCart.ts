'use client';

import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { CartItem, Product } from '@/types';

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const loadCart = () => {
      const savedCart = storage.get<CartItem[]>(STORAGE_KEYS.CART) || [];
      setCart(savedCart);
    };
    loadCart();
  }, []);

  const addToCart = (
    product: Product,
    quantity: number = 1,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    const currentCart = storage.get<CartItem[]>(STORAGE_KEYS.CART) || [];
    // Ищем товар с таким же ID, размером и цветом
    const existingItemIndex = currentCart.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
    );

    let newCart: CartItem[];
    if (existingItemIndex >= 0) {
      newCart = currentCart.map((item, index) =>
        index === existingItemIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [
        ...currentCart,
        { product, quantity, selectedSize, selectedColor },
      ];
    }

    storage.set(STORAGE_KEYS.CART, newCart);
    setCart(newCart);
    return newCart;
  };

  const removeFromCart = (productId: string, selectedSize?: string, selectedColor?: string) => {
    const currentCart = storage.get<CartItem[]>(STORAGE_KEYS.CART) || [];
    const newCart = currentCart.filter(
      (item) =>
        !(
          item.product.id === productId &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
        )
    );
    storage.set(STORAGE_KEYS.CART, newCart);
    setCart(newCart);
    return newCart;
  };

  const updateQuantity = (productId: string, quantity: number, selectedSize?: string, selectedColor?: string) => {
    if (quantity <= 0) {
      return removeFromCart(productId, selectedSize, selectedColor);
    }

    const currentCart = storage.get<CartItem[]>(STORAGE_KEYS.CART) || [];
    const newCart = currentCart.map((item) => {
      if (
        item.product.id === productId &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
      ) {
        return { ...item, quantity };
      }
      return item;
    });
    storage.set(STORAGE_KEYS.CART, newCart);
    setCart(newCart);
    return newCart;
  };

  const clearCart = () => {
    storage.set(STORAGE_KEYS.CART, []);
    setCart([]);
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  };

  const getItemCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
  };
};

