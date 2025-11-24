'use client';

import { useRouter } from 'next/navigation';

export default function Banner() {
  const router = useRouter();

  const handleClick = () => {
    // Переход на страницу с товарами со скидкой
    router.push('/sale');
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl p-6 mb-4 relative overflow-hidden animate-fadeIn hover:scale-[1.02] transition-transform duration-300 cursor-pointer active:scale-[0.98]"
    >
      <div className="relative z-10">
        <h2 className="text-3xl font-bold text-white mb-2 animate-slideDown">Большая распродажа</h2>
        <p className="text-white text-sm opacity-90 animate-slideDown" style={{ animationDelay: '100ms' }}>
          Получите модную одежду со скидкой до 50%
        </p>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20 animate-bounce-slow">
        <div className="h-full bg-white rounded-full transform translate-x-1/2" />
      </div>
    </div>
  );
}

