'use client';

import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { Product } from '@/types';

export const useWishlist = () => {
  const [wishlist, setWishlist] = useState<Product[]>([]);

  useEffect(() => {
    const loadWishlist = () => {
      const saved = storage.get<Product[]>(STORAGE_KEYS.WISHLIST) || [];
      setWishlist(saved);
    };
    loadWishlist();
  }, []);

  const addToWishlist = (product: Product) => {
    const current = storage.get<Product[]>(STORAGE_KEYS.WISHLIST) || [];
    if (!current.find((p) => p.id === product.id)) {
      const newWishlist = [...current, product];
      storage.set(STORAGE_KEYS.WISHLIST, newWishlist);
      setWishlist(newWishlist);
    }
  };

  const removeFromWishlist = (productId: string) => {
    const current = storage.get<Product[]>(STORAGE_KEYS.WISHLIST) || [];
    const newWishlist = current.filter((p) => p.id !== productId);
    storage.set(STORAGE_KEYS.WISHLIST, newWishlist);
    setWishlist(newWishlist);
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    toggleWishlist,
  };
};

