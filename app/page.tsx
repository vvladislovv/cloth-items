'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import Banner from '@/components/Banner';
import CategoryTabs from '@/components/CategoryTabs';
import ProductCard from '@/components/ProductCard';
import BottomNavigation from '@/components/BottomNavigation';
import ProductFilters from '@/components/ProductFilters';
import Notifications from '@/components/Notifications';
import { products } from '@/lib/data';
import { Product, FilterOptions } from '@/types';

export default function Home() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'all',
    sizes: [],
    colors: [],
    inStockOnly: false,
  });

  useEffect(() => {
    // Инициализация Telegram Web App
    import('@/lib/telegram').then(({ initTelegramWebApp }) => {
      initTelegramWebApp();
    });
  }, []);

  useEffect(() => {
    let filtered = products;

    // Фильтр по категории
    const categoryFilter = filters.category || selectedCategory;
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    // Фильтр по поисковому запросу
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Фильтр по цене
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }

    // Фильтр по размерам
    if (filters.sizes.length > 0) {
      filtered = filtered.filter((p) =>
        p.sizes?.some((size) => filters.sizes.includes(size))
      );
    }

    // Фильтр по цветам
    if (filters.colors.length > 0) {
      filtered = filtered.filter((p) =>
        p.colors?.some((color) => filters.colors.includes(color))
      );
    }

    // Фильтр по наличию
    if (filters.inStockOnly) {
      filtered = filtered.filter((p) => p.inStock);
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchQuery, filters]);

  return (
    <div className="min-h-screen bg-white pb-20 page-transition">
      <Header />
      <div className="px-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex-1 min-w-0">
            <SearchBar onSearch={setSearchQuery} />
          </div>
          <button
            onClick={() => setShowFilters(true)}
            className="p-2.5 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200 active:scale-95 flex-shrink-0"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="1" y1="14" x2="7" y2="14" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="17" y1="16" x2="23" y2="16" />
            </svg>
          </button>
          <div className="flex-shrink-0">
            <Notifications />
          </div>
        </div>
        <Banner />
        <CategoryTabs
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">Товары не найдены</p>
            <button
              onClick={() => {
                setFilters({
                  category: 'all',
                  sizes: [],
                  colors: [],
                  inStockOnly: false,
                });
                setSearchQuery('');
              }}
              className="text-pink-500 font-semibold"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-4">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => router.push(`/product/${product.id}`)}
              />
            ))}
          </div>
        )}
      </div>
      <BottomNavigation activeTab="home" />
      {showFilters && (
        <ProductFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}

