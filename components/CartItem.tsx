'use client';

import { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartItem({
  item,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">👕</span>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-800 text-sm mb-1 truncate">
          {item.product.name}
        </h3>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          {item.selectedSize && (
            <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
              Размер: {item.selectedSize}
            </span>
          )}
          {item.selectedColor && (
            <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
              Цвет: {item.selectedColor}
            </span>
          )}
        </div>
        <p className="text-pink-600 font-bold">{formatPrice(item.product.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onQuantityChange(item.quantity - 1)}
          className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-90 transition-all duration-200 hover:border-pink-300"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
        <span className="w-8 text-center font-semibold text-gray-800">
          {item.quantity}
        </span>
        <button
          onClick={() => onQuantityChange(item.quantity + 1)}
          className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-90 transition-all duration-200 hover:border-pink-300"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      <button
        onClick={onRemove}
        className="ml-2 p-2 text-pink-500 hover:bg-pink-50 rounded-lg active:scale-90 transition-all duration-200 hover:scale-110"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </button>
    </div>
  );
}

