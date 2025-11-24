'use client';

import { useWishlist } from '@/hooks/useWishlist';
import { Product } from '@/types';

interface WishlistButtonProps {
  product: Product;
  className?: string;
}

export default function WishlistButton({ product, className = '' }: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(product);
      }}
      className={`p-2 rounded-full transition-all duration-300 active:scale-90 hover:scale-110 ${
        inWishlist
          ? 'bg-pink-500 text-white animate-scaleIn'
          : 'bg-white text-gray-600 hover:bg-pink-50'
      } ${className}`}
      aria-label={inWishlist ? 'Удалить из избранного' : 'Добавить в избранное'}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={inWishlist ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}

