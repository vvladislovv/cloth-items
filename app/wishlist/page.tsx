'use client';

import { useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import ProductCard from '@/components/ProductCard';
import { useWishlist } from '@/hooks/useWishlist';

export default function WishlistPage() {
  const router = useRouter();
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-white pb-20 page-transition">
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
        <h1 className="text-xl font-bold text-gray-800">Избранное</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 mt-4">
        {wishlist.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">❤️</div>
            <p className="text-gray-500 mb-4 text-lg">Ваш список избранного пуст</p>
            <button
              onClick={() => router.push('/')}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95 hover:bg-pink-600 hover:shadow-lg"
            >
              Перейти к покупкам
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {wishlist.map((product, index) => (
              <div
                key={product.id}
                className="animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard
                  product={product}
                  onClick={() => router.push(`/product/${product.id}`)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNavigation activeTab="wishlist" />
    </div>
  );
}

