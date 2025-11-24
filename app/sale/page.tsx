'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import BottomNavigation from '@/components/BottomNavigation';
import { products } from '@/lib/data';
import { Product } from '@/types';

export default function SalePage() {
  const router = useRouter();
  
  // Фильтруем товары со скидкой (у которых есть originalPrice)
  const saleProducts = products.filter((product: Product) => product.originalPrice);

  return (
    <div className="min-h-screen bg-white pb-20 page-transition">
      <Header />
      <div className="px-4 pt-4">
        <button
          onClick={() => router.back()}
          className="mb-4 p-2 -ml-2 transition-all duration-200 active:scale-90 hover:bg-gray-100 rounded-full"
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
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Товары со скидкой</h1>
        {saleProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">Нет товаров со скидкой</p>
            <button
              onClick={() => router.push('/')}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95 hover:bg-pink-600"
            >
              Вернуться к каталогу
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {saleProducts.map((product, index) => (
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
      <BottomNavigation activeTab="home" />
    </div>
  );
}

