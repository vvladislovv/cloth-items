'use client';

import { useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import CartItem from '@/components/CartItem';
import { useCart } from '@/hooks/useCart';

export default function CartPage() {
  const router = useRouter();
  const { cart, updateQuantity, removeFromCart, getTotal } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const total = getTotal();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 page-transition">
      <div className="bg-white px-4 pt-4 pb-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-2 transition-all duration-200 active:scale-90 hover:bg-gray-100 rounded-full"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-600"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-800">Корзина</h1>
        <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center">
          <span className="text-pink-600 font-semibold">Е</span>
        </div>
      </div>

      <div className="px-4 mt-4">
        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">Ваша корзина пуста</p>
            <button
              onClick={() => router.push('/')}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Перейти к покупкам
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {cart.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}-${index}`}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CartItem
                    item={item}
                    onQuantityChange={(newQuantity) =>
                      updateQuantity(item.product.id, newQuantity, item.selectedSize, item.selectedColor)
                    }
                    onRemove={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                  />
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 font-medium">Итого:</span>
                <span className="text-2xl font-bold text-gray-800">
                  {formatPrice(total)}
                </span>
              </div>
              <button
                onClick={() => router.push('/checkout')}
                className="w-full bg-pink-500 text-white rounded-xl py-4 font-semibold text-lg shadow-lg hover:bg-pink-600 active:scale-95 transition-all duration-200 hover:shadow-xl"
              >
                Перейти к оплате
              </button>
            </div>
          </>
        )}
      </div>

      <BottomNavigation activeTab="cart" />
    </div>
  );
}

