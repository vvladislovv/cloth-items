'use client';

import { Product } from '@/types';
import WishlistButton from './WishlistButton';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 relative product-card animate-fadeIn"
    >
      <div className="aspect-square bg-gray-100 relative">
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-pink-50">
          <div className="w-24 h-24 rounded-full bg-pink-200 flex items-center justify-center">
            <span className="text-2xl">👕</span>
          </div>
        </div>
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold animate-bounce-slow">
            -{discount}%
          </div>
        )}
        <div className="absolute top-2 right-2" onClick={(e) => e.stopPropagation()}>
          <WishlistButton product={product} />
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-white px-3 py-1 rounded-lg font-semibold text-gray-800">
              Нет в наличии
            </span>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1">
          {product.name}
        </h3>
        {product.rating && (
          <div className="flex items-center gap-1 mb-1">
            <span className="text-yellow-400">⭐</span>
            <span className="text-xs text-gray-600">
              {product.rating} ({product.reviewsCount})
            </span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <p className="text-pink-600 font-bold text-base">
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
            <p className="text-gray-400 text-sm line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

