'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { products } from '@/lib/data';
import { Product } from '@/types';
import BottomNavigation from '@/components/BottomNavigation';
import { useCart } from '@/hooks/useCart';
import WishlistButton from '@/components/WishlistButton';
import SizeGuide from '@/components/SizeGuide';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === params.id);
    setProduct(foundProduct || null);
    if (foundProduct) {
      // Устанавливаем первый доступный размер и цвет по умолчанию
      if (foundProduct.sizes && foundProduct.sizes.length > 0) {
        setSelectedSize(foundProduct.sizes[0]);
      }
      if (foundProduct.colors && foundProduct.colors.length > 0) {
        setSelectedColor(foundProduct.colors[0]);
      }
    }
  }, [params.id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (product.sizes && !selectedSize) {
      alert('Пожалуйста, выберите размер');
      return;
    }
    addToCart(product, 1, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (product.sizes && !selectedSize) {
      alert('Пожалуйста, выберите размер');
      return;
    }
    addToCart(product, 1, selectedSize, selectedColor);
    router.push('/cart');
  };

  const discount = product?.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Товар не найден</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20 page-transition">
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
      </div>

      <div className="px-4">
        {/* Изображение товара */}
        <div className="aspect-square bg-gradient-to-br from-pink-100 to-pink-50 rounded-3xl mb-4 flex items-center justify-center relative overflow-hidden animate-fadeIn">
          <div className="w-40 h-40 rounded-full bg-pink-200 flex items-center justify-center">
            <span className="text-6xl">👔</span>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-pink-500" />
            <div className="w-2 h-2 rounded-full bg-pink-200" />
          </div>
          {discount > 0 && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold">
              -{discount}%
            </div>
          )}
          <div className="absolute top-16 right-4">
            <WishlistButton product={product} />
          </div>
        </div>

        {/* Информация о товаре */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-800 mb-1">
                {product.name}
              </h1>
              {product.brand && (
                <p className="text-gray-500 text-sm mb-2">{product.brand}</p>
              )}
              {product.rating && (
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviewsCount} отзывов)
                  </span>
                </div>
              )}
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-pink-600">
                {formatPrice(product.price)}
              </p>
              {product.originalPrice && (
                <p className="text-gray-400 text-sm line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}
            </div>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mt-4">
            {product.description}
          </p>
        </div>

        {/* Размер */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-4 animate-fadeIn">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800">Размер</h3>
              <button
                onClick={() => setShowSizeGuide(true)}
                className="text-pink-500 text-sm font-semibold hover:text-pink-600 transition-colors duration-200 active:scale-95"
              >
                Таблица размеров
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size, index) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 active:scale-95 ${
                    selectedSize === size
                      ? 'border-pink-500 bg-pink-50 text-pink-600 font-semibold scale-105'
                      : 'border-gray-200 text-gray-700 hover:border-pink-300 hover:scale-105'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Цвет */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-4 animate-fadeIn">
            <h3 className="font-semibold text-gray-800 mb-3">Цвет</h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color, index) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 active:scale-95 ${
                    selectedColor === color
                      ? 'border-pink-500 bg-pink-50 text-pink-600 font-semibold scale-105'
                      : 'border-gray-200 text-gray-700 hover:border-pink-300 hover:scale-105'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Кнопки действий */}
        <div className="flex gap-3 mb-8 animate-fadeIn">
          <button
            onClick={handleBuyNow}
            disabled={!product.inStock}
            className="flex-1 bg-pink-500 text-white rounded-xl py-4 font-semibold text-lg shadow-lg hover:bg-pink-600 active:scale-95 transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed hover:shadow-xl"
          >
            {product.inStock ? 'Купить сейчас' : 'Нет в наличии'}
          </button>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-14 h-14 bg-white border-2 border-pink-500 rounded-xl flex items-center justify-center hover:bg-pink-50 active:scale-95 transition-all duration-200 disabled:border-gray-300 disabled:cursor-not-allowed hover:scale-110"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-pink-500"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="m1 1 4 4 2 12h12l2-8H7" />
            </svg>
          </button>
        </div>
      </div>

      <BottomNavigation activeTab="home" />
      {showSizeGuide && <SizeGuide onClose={() => setShowSizeGuide(false)} />}
    </div>
  );
}

