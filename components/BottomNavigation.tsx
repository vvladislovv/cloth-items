'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';

interface BottomNavigationProps {
  activeTab: 'home' | 'wishlist' | 'cart' | 'profile';
}

export default function BottomNavigation({ activeTab }: BottomNavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { getItemCount } = useCart();
  const { wishlist } = useWishlist();
  const cartItemCount = getItemCount();
  const wishlistCount = wishlist.length;

  const getActiveTab = (): 'home' | 'wishlist' | 'cart' | 'profile' => {
    if (pathname === '/') return 'home';
    if (pathname === '/wishlist') return 'wishlist';
    if (pathname === '/cart') return 'cart';
    if (pathname === '/profile') return 'profile';
    return 'home';
  };

  const currentTab = getActiveTab();

  const tabs = [
    {
      id: 'home' as const,
      label: 'Главная',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      path: '/',
    },
    {
      id: 'wishlist' as const,
      label: 'Избранное',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
      path: '/wishlist',
      badge: wishlistCount > 0 ? wishlistCount : undefined,
    },
    {
      id: 'cart' as const,
      label: 'Корзина',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="m1 1 4 4 2 12h12l2-8H7" />
        </svg>
      ),
      path: '/cart',
      badge: cartItemCount > 0 ? cartItemCount : undefined,
    },
    {
      id: 'profile' as const,
      label: 'Профиль',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      path: '/profile',
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-50">
      <div className="flex justify-around items-center max-w-md mx-auto px-2 py-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => router.push(tab.path)}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-3 transition-all duration-300 relative active:scale-90 flex-1 ${
                isActive ? 'text-pink-500' : 'text-gray-400'
              }`}
            >
              <div className={`relative transition-all duration-300 ${isActive ? 'text-pink-500' : 'text-gray-400'}`}>
                {tab.icon}
                {tab.badge && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-semibold px-1">
                    {tab.badge > 9 ? '9+' : tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs font-medium ${isActive ? 'text-pink-500' : 'text-gray-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
