'use client';

interface CategoryTabsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: 'all', name: 'Все' },
  { id: 'popular', name: 'Популярные' },
  { id: 'recent', name: 'Недавние' },
  { id: 'recommended', name: 'Рекомендуемые' },
];

export default function CategoryTabs({
  selectedCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <div className="flex gap-3 mb-4 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category, index) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-6 py-3 rounded-full whitespace-nowrap transition-all duration-300 active:scale-95 animate-fadeIn text-sm font-medium ${
            selectedCategory === category.id
              ? 'bg-pink-500 text-white font-semibold shadow-lg'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-pink-300'
          }`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

