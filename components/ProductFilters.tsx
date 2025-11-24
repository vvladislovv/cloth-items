'use client';

import { useState } from 'react';
import { FilterOptions } from '@/types';
import { sizes, colors } from '@/lib/data';

interface ProductFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClose: () => void;
}

export default function ProductFilters({
  filters,
  onFiltersChange,
  onClose,
}: ProductFiltersProps) {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(filters);

  const handlePriceChange = (field: 'minPrice' | 'maxPrice', value: string) => {
    const numValue = value ? parseInt(value) : undefined;
    setLocalFilters({ ...localFilters, [field]: numValue });
  };

  const toggleSize = (size: string) => {
    const newSizes = localFilters.sizes.includes(size)
      ? localFilters.sizes.filter((s) => s !== size)
      : [...localFilters.sizes, size];
    setLocalFilters({ ...localFilters, sizes: newSizes });
  };

  const toggleColor = (color: string) => {
    const newColors = localFilters.colors.includes(color)
      ? localFilters.colors.filter((c) => c !== color)
      : [...localFilters.colors, color];
    setLocalFilters({ ...localFilters, colors: newColors });
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      category: 'all',
      sizes: [],
      colors: [],
      inStockOnly: false,
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end modal-backdrop" onClick={onClose}>
      <div 
        className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto pb-8 modal-content animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Индикатор для перетаскивания */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Фильтры</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200 active:scale-90"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-4 space-y-6 mt-4">
          {/* Цена */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Цена</h3>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-sm text-gray-600 mb-1 block">От</label>
                <input
                  type="number"
                  placeholder="0"
                  value={localFilters.minPrice || ''}
                  onChange={(e) => handlePriceChange('minPrice', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div className="flex-1">
                <label className="text-sm text-gray-600 mb-1 block">До</label>
                <input
                  type="number"
                  placeholder="100000"
                  value={localFilters.maxPrice || ''}
                  onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
          </div>

          {/* Размеры */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Размер</h3>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size, index) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 active:scale-95 animate-fadeIn bg-white ${
                    localFilters.sizes.includes(size)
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

          {/* Цвета */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Цвет</h3>
            <div className="flex flex-wrap gap-2">
              {colors.map((color, index) => (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 active:scale-95 animate-fadeIn bg-white ${
                    localFilters.colors.includes(color)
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

          {/* В наличии */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={localFilters.inStockOnly}
                onChange={(e) =>
                  setLocalFilters({ ...localFilters, inStockOnly: e.target.checked })
                }
                className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
              />
              <span className="text-gray-700">Только в наличии</span>
            </label>
          </div>
        </div>

        {/* Кнопки */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-4 mt-6 flex gap-3">
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-200 active:scale-95"
          >
            Сбросить
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-4 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl"
          >
            Применить
          </button>
        </div>
      </div>
    </div>
  );
}

